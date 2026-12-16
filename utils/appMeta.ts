// Application metadata injected from package.json at build time (vite.config.ts).

declare const __APP_SEMVER__: string | undefined;
declare const __APP_RELEASE_YEAR__: string | undefined;

/** Semantic version from package.json, stamped by Vite. */
export const APP_SEMVER: string =
  typeof __APP_SEMVER__ !== 'undefined' && __APP_SEMVER__ ? __APP_SEMVER__ : '1.0.0';

/** Four-digit release year, stamped by Vite. */
export const APP_RELEASE_YEAR: string =
  typeof __APP_RELEASE_YEAR__ !== 'undefined' && __APP_RELEASE_YEAR__
    ? __APP_RELEASE_YEAR__
    : String(new Date().getFullYear());

export const APP_CREATOR = {
  name: 'Thiago Siqueira',
  role: 'EFL Teacher & Creator',
} as const;
