// The AI chain for text (2026-11-14, chosen by the teacher). Writers are tried in this order:
//   1. Groq     qwen/qwen3.8-27b           (key GROQ_API_KEY; gpt-oss-120b if qwen is not found)
//   2. NVIDIA   z-ai/glm-5.3-flash         (key NVIDIA_API_KEY)
//   3. NVIDIA   nemotron 3 ultra           (key NVIDIA_API_KEY)
//   4. Gemini   gemini-3.5-flash-lite      (key GEMINI_API_KEY)
// and the offline bank after that (in the game). A different model checks every item blind: for a
// Groq item, Groq openai/gpt-oss-120b; for an NVIDIA item, minimaxai/minimax-m3.1-flash on a second
// NVIDIA account (key NVIDIA_CHECKER_API_KEY, or NVIDIA_API_KEY without it); see checkerOrder.
// (glm wrote first from PR #28 until it kept taking over 12 s, 2026-11-14.)
// Keys live only in the server's secrets (Cloudflare Pages > Settings > Variables and Secrets).
import { resolveGroqApiKey, callGroqChatCompletion, convertToStrictJsonSchema, extractJsonFromText, toStrictGroqResponseFormat } from '../utils/groqUtils';
import { AI_CHAIN_BUDGET_MS, AI_TIMEOUT_MS, AiTimeoutError, HEDGE_AFTER_MS, REASONING_HEADROOM_TOKENS, sentenceTiming, type SentenceUrgency, aiBreaker, aiModels, failureReason, isReasoningModel, parseRetryAfter, withTimeout, type AiCallKind, type AiMeta, type AiProvider, type BreakerKey } from './providers';

export const NVIDIA_BASE_URL = 'https://integrate.api.nvidia.com/v1';

const env = (name: string): string => String((typeof process !== 'undefined' ? process.env?.[name] : '') || '').trim();
const usableKey = (k: string) => k.length > 5;

const cleanSecret = (name: string): string => env(name).replace(/^['"]+|['"]+$/g, '').trim();

/** The NVIDIA account that writes (Kimi K3.1 Pro, glm fallback, and Nemotron as backup). */
export function nvidiaKey(): string {
  return cleanSecret('NVIDIA_API_KEY');
}
/** The second NVIDIA account, for the blind check. Without it the check uses the writer's key. */
export function nvidiaCheckerKey(): string {
  const own = cleanSecret('NVIDIA_CHECKER_API_KEY');
  return usableKey(own) ? own : nvidiaKey();
}
const PLACEHOLDER_KEY = /^(my_|your_|replace_|placeholder|changeme|todo|example|none|null|undefined)/i;

export function geminiKey(): string {
  const k = env('GEMINI_API_KEY') || env('API_KEY');
  if (!usableKey(k) || k.startsWith('gsk_') || PLACEHOLDER_KEY.test(k)) return '';
  return k;
}

/** One request to an AI, the same shape for every provider. */
export interface TextRequest {
  prompt: string;
  responseSchema?: any;
  schemaName?: string;
  maxCompletionTokens?: number;
  temperature?: number;
  /** Which call this is; a batch lets Qwen think first (2026-11-14). */
  kind?: AiCallKind;
}

/** One model on one account. `call` makes the request; the chain adds time limits and the breaker. */
export interface ChainModel {
  provider: AiProvider;
  breaker: BreakerKey;
  /** The model name (or, for Groq and Gemini, the first of the list it rotates through). */
  model: string;
  call: (req: TextRequest, timeoutMs: number, signal?: AbortSignal) => Promise<{ text: string; model: string; tokens?: number }>;
}

/** Removes a model's thinking (<think>...</think>) and finds the JSON when JSON was asked for. */
export function cleanModelText(raw: string, wantJson: boolean): string {
  let text = String(raw || '').replace(/<think>[\s\S]*?<\/think>/gi, '').replace(/^[\s\S]*?<\/think>/i, '').trim();
  // Some reasoning models emit an opening <think> tag without closing it before answering.
  if (/<think>/i.test(text)) {
    const withoutUnclosed = text.replace(/<think>[\s\S]*$/i, '').trim();
    if (withoutUnclosed) text = withoutUnclosed;
  }
  return wantJson ? extractJsonFromText(text) : text;
}

/**
 * If a schema expects `{ <singleRequiredArrayField>: [...] }` (e.g. batch `{"items": [...]}`),
 * returns that field name so a bare top-level JSON array from a prompt-mode model can be wrapped.
 */
function singleRequiredArrayField(schema: any): string | null {
  const props = schema?.properties;
  if (!props || typeof props !== 'object') return null;
  const required: string[] = Array.isArray(schema?.required) ? schema.required : Object.keys(props);
  if (required.length !== 1) return null;
  const field = required[0];
  const fieldType = String(props[field]?.type || '').toUpperCase();
  return fieldType === 'ARRAY' ? field : null;
}

/**
 * The JSON shape, written into the prompt. A provider without a strict JSON-schema mode (NVIDIA's
 * json_object, or none at all) never sees the schema otherwise, and then invents its own field names:
 * the 2026-11-14 bug where every NVIDIA item came back without "text".
 */
export function schemaInstruction(schema: any): string {
  return `\n\n=== REPLY FORMAT ===\nReply with ONE JSON object that matches this JSON Schema exactly: use these field names, fill every required field, add no other text.\n${JSON.stringify(convertToStrictJsonSchema(schema))}`;
}

/** The required top-level fields the answer lacks (an empty list when it has them all). */
export function missingFields(schema: any, parsed: unknown): string[] {
  const required: string[] = Array.isArray(schema?.required) ? schema.required : Object.keys(schema?.properties || {});
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return ['(not an object)'];
  return required.filter((k) => (parsed as Record<string, unknown>)[k] === undefined);
}

export interface OpenAiCallOptions extends TextRequest {
  baseUrl: string;
  apiKey: string;
  model: string;
  /** 'schema': strict JSON schema; 'object': any JSON; 'prompt': JSON is asked for in words only. */
  jsonMode: 'schema' | 'object' | 'prompt';
  extraBody?: Record<string, unknown>;
  signal?: AbortSignal;
}

/**
 * Any OpenAI-compatible chat API (NVIDIA). When the provider refuses the JSON setting
 * (HTTP 400), the same request is sent once more with JSON asked for in words, and the answer is
 * cleaned up here.
 */
export async function callOpenAiCompatible(o: OpenAiCallOptions): Promise<{ text: string; model: string; tokens?: number }> {
  const wantJson = Boolean(o.responseSchema);
  let mode = wantJson ? o.jsonMode : 'prompt';
  // A thinking model (gpt-oss) spends tokens on hidden reasoning before it answers: give it room,
  // and ask it to think briefly.
  const thinks = isReasoningModel(o.model);
  let maxTokens = (o.maxCompletionTokens ?? 1024) + (thinks ? REASONING_HEADROOM_TOKENS : 0);
  let raisedTokens = false;
  let extraBody = o.extraBody;
  for (let attempt = 0; attempt < 3; attempt++) {
    const body: Record<string, any> = {
      model: o.model,
      messages: [
        {
          role: 'system',
          content:
            'You are an expert Cambridge English linguistics examiner. Follow all instructions with 100% precision.' +
            (wantJson ? ' Reply with one JSON object only, no other text.' : ''),
        },
        { role: 'user', content: wantJson && mode !== 'schema' ? o.prompt + schemaInstruction(o.responseSchema) : o.prompt },
      ],
      temperature: o.temperature ?? 0.6,
      max_tokens: maxTokens,
      ...(thinks ? { reasoning_effort: 'low' } : {}),
      ...(extraBody || {}),
    };
    if (wantJson && mode === 'schema') body.response_format = toStrictGroqResponseFormat(o.responseSchema, o.schemaName || 'grammar_casino_schema');
    if (wantJson && mode === 'object') body.response_format = { type: 'json_object' };
    const res = await fetch(`${o.baseUrl.replace(/\/+$/, '')}/chat/completions`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${o.apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      ...(o.signal ? { signal: o.signal } : {}),
    });
    if (!res.ok) {
      const errText = await res.text().catch(() => '');
      if (res.status === 400 && wantJson && mode !== 'prompt' && attempt === 0) {
        mode = 'prompt';
        continue;
      }
      const chatKwargs = (extraBody as { chat_template_kwargs?: { reasoning_effort?: string } } | undefined)?.chat_template_kwargs;
      if (res.status === 400 && chatKwargs?.reasoning_effort && attempt === 0) {
        extraBody = { chat_template_kwargs: { enable_thinking: false } };
        continue;
      }
      const err: any = new Error(`HTTP ${res.status}: ${errText.slice(0, 200)}`);
      err.status = res.status;
      err.retryAfterMs = parseRetryAfter(res.headers?.get?.('retry-after'));
      throw err;
    }
    const data: any = await res.json();
    const choice = data?.choices?.[0];
    const content = choice?.message?.content;
    if (typeof content !== 'string' || !content.trim()) {
      // A thinking model can spend every token on its hidden reasoning and say nothing.
      const why = choice?.finish_reason === 'length' ? 'ran out of tokens while thinking' : choice?.message?.reasoning_content || choice?.message?.reasoning ? 'only thinking, no answer' : 'empty answer';
      // Once, the same request with twice the room (tokens cost only what is used).
      if (choice?.finish_reason === 'length' && !raisedTokens) {
        raisedTokens = true;
        maxTokens = Math.min(MAX_TOKENS_CEILING, maxTokens * 2);
        continue;
      }
      throw new Error(why);
    }
    let text = cleanModelText(content, wantJson);
    if (wantJson) {
      // A broken or incomplete answer counts as a failure, so the next provider is tried.
      let parsed: unknown;
      try {
        parsed = JSON.parse(text);
      } catch {
        // If the model hit the token limit mid-JSON, retry once with twice the token budget.
        if (choice?.finish_reason === 'length' && !raisedTokens) {
          raisedTokens = true;
          maxTokens = Math.min(MAX_TOKENS_CEILING, maxTokens * 2);
          continue;
        }
        throw new Error(choice?.finish_reason === 'length' ? 'ran out of tokens mid-JSON' : 'answer was not JSON');
      }
      if (Array.isArray(parsed)) {
        const wrapperKey = singleRequiredArrayField(o.responseSchema);
        if (wrapperKey) {
          parsed = { [wrapperKey]: parsed };
          text = JSON.stringify(parsed);
        }
      }
      const missing = missingFields(o.responseSchema, parsed);
      if (missing.length) throw new Error(`answer missing ${missing.slice(0, 3).join(', ')}`);
    }
    return { text, model: String(data?.model || o.model), tokens: data?.usage?.total_tokens };
  }
  throw new Error('no answer');
}

/** The most tokens one answer may ask for, also after doubling. */
export const MAX_TOKENS_CEILING = 32_000;

/** Tries each model name in turn when a name is not found (404) or gated (403), so a renamed/gated model still works. */
async function firstModelThatExists(models: string[], run: (model: string) => Promise<{ text: string; model: string; tokens?: number }>) {
  let last: unknown = null;
  for (const model of models) {
    try {
      return await run(model);
    } catch (e: any) {
      last = e;
      if (e?.status !== 404 && e?.status !== 403) throw e;
    }
  }
  throw last || new Error('no model');
}

/**
 * The NVIDIA settings that turn a model's thinking off, so it answers quickly. Thinking models on
 * NVIDIA read `chat_template_kwargs`; a model that does not know the setting ignores it.
 */
export const NVIDIA_NO_THINKING = { chat_template_kwargs: { enable_thinking: false, thinking: false } };

/**
 * Reasoning mode for NVIDIA Nemotron ahead-of-time batches (default 'off' because NVIDIA NIM
 * ignores reasoning_effort inside chat_template_kwargs and runs ~8x slower with full CoT;
 * opt in with NVIDIA_BATCH_THINKING=low|medium|high). Live single hands always keep thinking off.
 */
function nvidiaBatchReasoningEffort(): 'off' | 'low' | 'medium' | 'high' {
  const raw = env('NVIDIA_BATCH_THINKING').toLowerCase();
  if (raw === 'medium' || raw === 'high' || raw === 'low') return raw;
  return 'off';
}

/**
 * The primary pair: Nemotron 3.5 Super (glm fallback) writes on NVIDIA_API_KEY, minimax checks on
 * NVIDIA_CHECKER_API_KEY. Ahead-of-time Nemotron batches use low reasoning with extra token
 * headroom; live single hands keep thinking off for speed.
 */
function nvidiaPairModel(role: 'writer' | 'checker'): ChainModel | null {
  const key = role === 'writer' ? nvidiaKey() : nvidiaCheckerKey();
  if (!usableKey(key)) return null;
  const models = role === 'writer' ? aiModels().nvidiaWriter : aiModels().nvidiaChecker;
  if (!models.length) return null;
  return {
    provider: 'nvidia',
    breaker: role === 'writer' ? 'nvidia-writer' : 'nvidia-checker',
    model: models[0],
    call: (req, _timeoutMs, signal) =>
      firstModelThatExists(models, (model) => {
        const isNemotron = /nemotron/i.test(model);
        const isKimi = /kimi/i.test(model);
        const batchEffort = isNemotron && role === 'writer' && req.kind === 'batch' ? nvidiaBatchReasoningEffort() : 'off';
        const nemotronThinks = batchEffort !== 'off';
        const nemotronExtra = nemotronThinks
          ? { chat_template_kwargs: { enable_thinking: true, reasoning_effort: batchEffort } }
          : { chat_template_kwargs: { enable_thinking: false } };
        const maxCompletionTokens = nemotronThinks
          ? Math.min(MAX_TOKENS_CEILING, (req.maxCompletionTokens ?? 1024) + REASONING_HEADROOM_TOKENS)
          : req.maxCompletionTokens;
        return callOpenAiCompatible({
          ...req,
          maxCompletionTokens,
          baseUrl: env('NVIDIA_BASE_URL') || NVIDIA_BASE_URL,
          apiKey: key,
          model,
          // Nemotron models on NVIDIA work cleanest with prompt-embedded JSON schema;
          // ahead-of-time batches use low reasoning, live single hands keep thinking off.
          // Kimi uses top-level `reasoning_effort: 'low'` (no chat_template_kwargs).
          jsonMode: isNemotron ? 'prompt' : 'object',
          extraBody: isKimi ? undefined : isNemotron ? nemotronExtra : NVIDIA_NO_THINKING,
          signal,
        });
      }),
  };
}

/** Nemotron 3 Ultra, the backup writer, on the writer's key. */
function nemotronModel(): ChainModel | null {
  const key = nvidiaKey();
  if (!usableKey(key)) return null;
  const models = aiModels().nvidiaText;
  if (!models.length) return null;
  return {
    provider: 'nvidia',
    breaker: 'nemotron',
    model: models[0],
    // Nemotron 3 Ultra has no JSON mode; thinking is turned off so it answers quickly.
    call: (req, _timeoutMs, signal) =>
      firstModelThatExists(models, (model) =>
        callOpenAiCompatible({
          ...req,
          baseUrl: env('NVIDIA_BASE_URL') || NVIDIA_BASE_URL,
          apiKey: key,
          model,
          jsonMode: 'prompt',
          extraBody: { chat_template_kwargs: { enable_thinking: false } },
          signal,
        })
      ),
  };
}

function groqModel(models: string[]): ChainModel | null {
  const key = resolveGroqApiKey();
  if (!key || !models.length) return null;
  return {
    provider: 'groq',
    breaker: 'groq',
    model: models[0],
    call: (req) =>
      callGroqChatCompletion({
        apiKey: key,
        prompt: req.prompt,
        responseSchema: req.responseSchema,
        schemaName: req.schemaName,
        maxCompletionTokens: req.maxCompletionTokens,
        temperature: req.temperature,
        models,
        // A batch is made ahead, so Qwen may think for accuracy; a single sentence stays fast.
        allowThinking: req.kind === 'batch',
      }),
  };
}

/** Gemini goes through the existing client with its model rotation (set by aiProviders.ts). */
export type GeminiRunner = (req: TextRequest, models: string[]) => Promise<{ text: string; model: string }>;
let geminiRunner: GeminiRunner | null = null;
export function setGeminiRunner(run: GeminiRunner): void {
  geminiRunner = run;
}

function geminiModel(models: string[]): ChainModel | null {
  if (!geminiKey() || !geminiRunner || !models.length) return null;
  const run = geminiRunner;
  return { provider: 'gemini', breaker: 'gemini', model: models[0], call: (req) => run(req, models) };
}

/** Default writer order for live single hands: fast Groq first, then NVIDIA Nemotron 3.5 Super, Nemotron 3 Ultra, Gemini. */
export const DEFAULT_WRITER_ORDER: BreakerKey[] = ['groq', 'nvidia-writer', 'nemotron', 'gemini'];
/** Default writer order for ahead-of-time batches: NVIDIA Nemotron 3.5 Super first, then Groq, Nemotron 3 Ultra, Gemini. */
export const DEFAULT_BATCH_WRITER_ORDER: BreakerKey[] = ['nvidia-writer', 'groq', 'nemotron', 'gemini'];
const WRITER_NAMES: BreakerKey[] = ['groq', 'nvidia-writer', 'nemotron', 'gemini'];

function parseWriterOrderEnv(name: string): BreakerKey[] {
  const listed = env(name)
    .split(',')
    .map((x) => x.trim().toLowerCase())
    .filter((x): x is BreakerKey => (WRITER_NAMES as string[]).includes(x));
  return listed.filter((x, i) => listed.indexOf(x) === i);
}

/**
 * The order from AI_WRITER_ORDER (or AI_BATCH_WRITER_ORDER for batches), e.g.
 * "nvidia-writer,groq,nemotron,gemini". When AI_BATCH_WRITER_ORDER is unset, AI_WRITER_ORDER
 * overrides both; when both are unset, batches use DEFAULT_BATCH_WRITER_ORDER (Kimi first) and
 * live single hands use DEFAULT_WRITER_ORDER (Groq first).
 */
export function writerOrder(kind?: AiCallKind): BreakerKey[] {
  if (kind === 'batch') {
    const batchListed = parseWriterOrderEnv('AI_BATCH_WRITER_ORDER');
    if (batchListed.length) return batchListed;
    const globalListed = parseWriterOrderEnv('AI_WRITER_ORDER');
    if (globalListed.length) return globalListed;
    return DEFAULT_BATCH_WRITER_ORDER;
  }
  const listed = parseWriterOrderEnv('AI_WRITER_ORDER');
  return listed.length ? listed : DEFAULT_WRITER_ORDER;
}

/** The writers, in the order they are tried. Only those with a key are listed. */
export function writerChain(kind?: AiCallKind): ChainModel[] {
  const m = aiModels();
  const make: Record<string, () => ChainModel | null> = {
    groq: () => groqModel(m.groqText),
    'nvidia-writer': () => nvidiaPairModel('writer'),
    nemotron: () => nemotronModel(),
    gemini: () => geminiModel(m.geminiText),
  };
  return writerOrder(kind)
    .map((key) => make[key]())
    .filter((x): x is ChainModel => Boolean(x));
}

export function hasAnyTextKey(): boolean {
  return writerChain().length > 0;
}

/**
 * Who checks what a writer wrote, best first. Always a different model, and on another account
 * where there is one, so the checker cannot share the writer's blind spots or its daily allowance.
 */
export function checkerOrder(writer: AiProvider, writerModel?: string, speed: 'best' | 'fast' = 'best'): ChainModel[] {
  const m = aiModels();
  // Groq checks with its own checker list (gpt-oss-20b first), never the model that wrote the item.
  const groqCheckers = m.groqChecker.filter((x) => x !== writerModel);
  const geminiOther = m.geminiChecker.filter((x) => x !== writerModel);
  const nvidiaChecker = nvidiaPairModel('checker');
  const groqChecker = groqModel(groqCheckers);
  const gemini = geminiModel(geminiOther);
  const order: Record<AiProvider, Array<ChainModel | null>> = {
    // Prefer fast cross-provider Groq checker before MiniMax (which took >20 s on NVIDIA NIM batches).
    nvidia: [groqChecker, nvidiaChecker, gemini],
    groq: [groqChecker, nvidiaChecker, gemini],
    gemini: [gemini, groqChecker, nvidiaChecker],
  };
  const list = order[writer].filter((x): x is ChainModel => Boolean(x) && x!.model !== writerModel);
  // A sentence the class waits for: the fastest checker first (Groq), the others after it.
  if (speed === 'fast') return [...list.filter((c) => c.provider === 'groq'), ...list.filter((c) => c.provider !== 'groq')];
  return list;
}

/** The first checker that is not resting, or null (then only the rules check the item). */
export function pickChecker(writer: AiProvider, writerModel?: string, now: number = Date.now(), speed: 'best' | 'fast' = 'best'): ChainModel | null {
  return checkerOrder(writer, writerModel, speed).find((c) => !aiBreaker.isOpen(c.breaker, now)) || null;
}

/** "nvidia-writer resting, 85 s left": a provider skipped because it is resting, for the log. */
export function restingNote(key: BreakerKey, now: number = Date.now()): string {
  const left = Math.max(0, Math.round((aiBreaker.restingUntil(key) - now) / 1000));
  return left ? `${key} resting, ${left} s left` : `${key} resting`;
}

/** "nvidia-writer still busy after 6.3 s": another model answered first, for the log. */
export function stillBusyNote(key: BreakerKey, started: number, now: number = Date.now()): string {
  return `${key} still busy after ${((now - started) / 1000).toFixed(1)} s`;
}

/** Runs one model with its time limit, aborts stale fetches on timeout, and tells the breaker how it went. */
export async function runOnce(model: ChainModel, req: TextRequest, timeoutMs: number) {
  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  try {
    const out = await withTimeout(model.call(req, timeoutMs, controller?.signal), timeoutMs, model.breaker);
    aiBreaker.recordSuccess(model.breaker);
    return out;
  } catch (rawErr: any) {
    controller?.abort();
    const err = rawErr?.name === 'AbortError' ? new AiTimeoutError(model.breaker, timeoutMs) : rawErr;
    // A busy provider (429) rests at once, for as long as it asked, instead of being asked again.
    if (err?.status === 429) err.restedMs = aiBreaker.recordBusy(model.breaker, err.retryAfterMs);
    else aiBreaker.recordFailure(model.breaker);
    throw err;
  }
}

/**
 * The blind check (2026-11-14): the first checker that is not resting is asked; when it fails the
 * next one is asked at once, and when it is still busy after `hedgeAfterMs` the next one starts as
 * well. The first answer counts. `onModel` learns which checker answered, for the debug log.
 */
export function runCheckers(
  checkers: ChainModel[],
  req: TextRequest,
  opts: { timeoutMs: number; hedgeAfterMs?: number; onModel?: (model: string) => void; onNotes?: (notes: string[]) => void }
): Promise<string> {
  const started = Date.now();
  const deadline = started + opts.timeoutMs;
  const reasons: string[] = [];
  const usable = checkers.filter((c) => {
    if (!aiBreaker.isOpen(c.breaker)) return true;
    reasons.push(restingNote(c.breaker));
    return false;
  });
  const busy = new Set<ChainModel>();
  return new Promise((resolve, reject) => {
    let next = 0;
    let running = 0;
    let done = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const fail = () => {
      if (done || running > 0 || next < usable.length) return;
      done = true;
      clearTimeout(timer);
      opts.onNotes?.(reasons);
      reject(new Error(reasons.length ? reasons.join('; ') : 'no checker'));
    };
    const launch = () => {
      if (done) return;
      const left = deadline - Date.now();
      if (next >= usable.length || left < 500) {
        next = usable.length;
        return fail();
      }
      const model = usable[next++];
      running++;
      busy.add(model);
      clearTimeout(timer);
      if (opts.hedgeAfterMs && next < usable.length) timer = setTimeout(launch, opts.hedgeAfterMs);
      runOnce(model, req, left).then(
        (out) => {
          running--;
          busy.delete(model);
          if (done) return;
          done = true;
          clearTimeout(timer);
          busy.forEach((m) => reasons.push(stillBusyNote(m.breaker, started)));
          opts.onModel?.(out.model || model.model);
          opts.onNotes?.(reasons);
          resolve(out.text);
        },
        (err) => {
          running--;
          busy.delete(model);
          reasons.push(`${model.breaker} ${failureReason(err)}`);
          if (done) return;
          if (next < usable.length) launch();
          else fail();
        }
      );
    };
    launch();
  });
}

/** One writer's run, for the timing line in the debug log. */
export interface WriterRun {
  key: BreakerKey;
  /** When it started, counted from the start of the chain. */
  startedMs: number;
  /** How long it took, once it answered or failed. */
  tookMs?: number;
  outcome?: 'wrote' | 'failed';
  reason?: string;
}

const secs = (ms: number) => `${(ms / 1000).toFixed(1)} s`;

/**
 * "nvidia-writer wrote in 6.4 s; nemotron still writing after 1.4 s (started at 5.0 s)": every
 * writer that was started, how long it took or has taken so far (2026-11-14, so the real
 * latencies are visible in the debug log).
 */
export function writerTimingNote(runs: WriterRun[], elapsedMs: number): string {
  return runs
    .map((r) => {
      const from = r.startedMs >= 50 ? ` (started at ${secs(r.startedMs)})` : '';
      if (r.outcome === 'wrote') return `${r.key} wrote in ${secs(r.tookMs ?? 0)}${from}`;
      if (r.outcome === 'failed') return `${r.key} failed after ${secs(r.tookMs ?? 0)}${r.reason ? ` (${r.reason})` : ''}${from}`;
      return `${r.key} still writing after ${secs(Math.max(0, elapsedMs - r.startedMs))}${from}`;
    })
    .join('; ');
}

/**
 * Walks the writer chain until one answers. Every provider that is skipped or fails adds to the
 * reason in the debug log ("nvidia-writer 429; nemotron timeout"). All of them failing throws, and
 * the game deals from its offline bank.
 */
export async function runWriterChain(
  req: TextRequest,
  kind: AiCallKind,
  chain: ChainModel[] = writerChain(kind),
  urgency: SentenceUrgency = 'now'
): Promise<{ text: string; meta: AiMeta }> {
  req = { ...req, kind };
  if (kind === 'generate') return runHedgedChain(req, chain, urgency);
  const started = Date.now();
  const deadline = started + AI_CHAIN_BUDGET_MS[kind];
  const reasons: string[] = [];
  const runs: WriterRun[] = [];
  let lastError: unknown = null;
  for (const model of chain) {
    if (aiBreaker.isOpen(model.breaker)) {
      reasons.push(restingNote(model.breaker));
      continue;
    }
    const left = deadline - Date.now();
    if (left < 1_000) {
      reasons.push('out of time');
      break;
    }
    const run: WriterRun = { key: model.breaker, startedMs: Date.now() - started };
    runs.push(run);
    try {
      const out = await runOnce(model, req, Math.min(AI_TIMEOUT_MS[kind], left));
      Object.assign(run, { outcome: 'wrote', tookMs: Date.now() - started - run.startedMs });
      return {
        text: out.text,
        meta: {
          provider: model.provider,
          model: out.model,
          tokens: out.tokens,
          latencyMs: Date.now() - started,
          fallbackReason: reasons.length ? reasons.join('; ') : undefined,
          chain: chain.map((m) => m.breaker).join(','),
          writers: writerTimingNote(runs, Date.now() - started),
        },
      };
    } catch (err) {
      lastError = err;
      Object.assign(run, { outcome: 'failed', tookMs: Date.now() - started - run.startedMs, reason: failureReason(err) });
      reasons.push(`${model.breaker} ${failureReason(err)}`);
      console.info(`[AI chain] ${model.breaker} failed, trying the next one:`, failureReason(err));
    }
  }
  const err: any =
    lastError instanceof Error
      ? lastError
      : new Error(chain.length ? 'The AI is resting after repeated failures.' : 'No AI provider could answer.');
  err.chainReasons = reasons;
  err.chainConfigured = chain.map((m) => m.breaker).join(',');
  err.chainWriters = writerTimingNote(runs, Date.now() - started);
  if (!err.status) err.status = 503;
  throw err;
}

/** A new sentence: after the head start, each backup writer starts this long after the one before. */
export { HEDGE_AFTER_MS };

/**
 * For a single sentence (2026-11-14). The first writer (Groq qwen) works alone for a head start
 * (3 s when the class waits, 4 s for a sentence made ahead; sentenceTiming). When it has not
 * answered by then, the backup writers start one after another, 1.5 s apart (or at once when the
 * one before fails), and the first good answer wins. A writer that fails early hands over at once.
 */
export function runHedgedChain(req: TextRequest, chain: ChainModel[] = writerChain(), urgency: SentenceUrgency = 'now'): Promise<{ text: string; meta: AiMeta }> {
  const timing = sentenceTiming(urgency);
  const started = Date.now();
  const deadline = started + timing.writerBudgetMs;
  const reasons: string[] = [];
  const runs: WriterRun[] = [];
  const usable = chain.filter((m) => {
    if (!aiBreaker.isOpen(m.breaker)) return true;
    reasons.push(restingNote(m.breaker));
    return false;
  });
  const failure = (lastError: unknown) => {
    const err: any =
      lastError instanceof Error ? lastError : new Error(chain.length ? 'The AI is resting after repeated failures.' : 'No AI provider could answer.');
    err.chainReasons = reasons;
    err.chainConfigured = chain.map((m) => m.breaker).join(',');
    err.chainWriters = writerTimingNote(runs, Date.now() - started);
    if (!err.status) err.status = 503;
    return err;
  };
  return new Promise((resolve, reject) => {
    let next = 0;
    let running = 0;
    const busy = new Set<ChainModel>();
    let done = false;
    let lastError: unknown = null;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const settleIfOver = () => {
      if (!done && running === 0 && next >= usable.length) {
        done = true;
        clearTimeout(timer);
        reject(failure(lastError));
      }
    };
    const launch = () => {
      if (done || next >= usable.length) return settleIfOver();
      const left = deadline - Date.now();
      if (left < 1_000) {
        reasons.push('out of time');
        next = usable.length;
        return settleIfOver();
      }
      const first = next === 0;
      const model = usable[next++];
      const run: WriterRun = { key: model.breaker, startedMs: Date.now() - started };
      runs.push(run);
      running++;
      busy.add(model);
      clearTimeout(timer);
      // The first writer works alone for its head start; the backups follow each other faster.
      timer = setTimeout(launch, first ? timing.headStartMs : timing.hedgeAfterMs);
      runOnce(model, req, left).then(
        (out) => {
          running--;
          busy.delete(model);
          Object.assign(run, { outcome: 'wrote', tookMs: Date.now() - started - run.startedMs });
          if (done) return;
          done = true;
          clearTimeout(timer);
          // A writer that started earlier and has not answered yet is named, so the log shows why
          // it was not used (2026-11-14: a writer was "skipped" with no reason).
          busy.forEach((m) => reasons.push(stillBusyNote(m.breaker, started)));
          resolve({
            text: out.text,
            meta: {
              provider: model.provider,
              model: out.model,
              tokens: out.tokens,
              latencyMs: Date.now() - started,
              fallbackReason: reasons.length ? reasons.join('; ') : undefined,
              chain: chain.map((m) => m.breaker).join(','),
              writers: writerTimingNote(runs, Date.now() - started),
              urgency,
            },
          });
        },
        (err) => {
          running--;
          busy.delete(model);
          Object.assign(run, { outcome: 'failed', tookMs: Date.now() - started - run.startedMs, reason: failureReason(err) });
          lastError = err;
          reasons.push(`${model.breaker} ${failureReason(err)}`);
          if (done) return;
          if (next < usable.length) launch();
          else settleIfOver();
        }
      );
    };
    if (!usable.length) {
      done = true;
      reject(failure(null));
      return;
    }
    launch();
  });
}
