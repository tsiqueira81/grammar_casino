import fs from 'fs';
import path from 'path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { execSync } from 'child_process';

// Package A4: every build carries its commit and date, shown small in the settings footer.
function appVersion(): string {
  let commit = (process.env.CF_PAGES_COMMIT_SHA || process.env.GITHUB_SHA || '').slice(0, 7);
  if (!commit) {
    try {
      commit = execSync('git rev-parse --short HEAD', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim();
    } catch {
      commit = 'local';
    }
  }
  return `${commit} · ${new Date().toISOString().slice(0, 10)}`;
}

function packageSemver(): string {
  try {
    const raw = fs.readFileSync(path.resolve(__dirname, 'package.json'), 'utf8');
    const parsed = JSON.parse(raw) as { version?: string };
    return typeof parsed.version === 'string' && parsed.version.trim() ? parsed.version.trim() : '1.0.0';
  } catch {
    return '1.0.0';
  }
}

export default defineConfig(() => {
    return {
      server: {
        port: 3000,
        host: '0.0.0.0',
        allowedHosts: true as const,
      },
      plugins: [react()],
      define: {
        __APP_VERSION__: JSON.stringify(appVersion()),
        __APP_SEMVER__: JSON.stringify(packageSemver()),
        __APP_RELEASE_YEAR__: JSON.stringify(String(new Date().getFullYear())),
      },
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
        }
      }
    };
});
