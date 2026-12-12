import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

/** Package root: walk up from this file until package.json named "scoperun". */
function findRoot(): string {
  let dir = dirname(fileURLToPath(import.meta.url));
  for (let i = 0; i < 6; i++) {
    const pkg = join(dir, 'package.json');
    if (existsSync(pkg)) {
      try {
        if (JSON.parse(readFileSync(pkg, 'utf8')).name === 'scoperun') return dir;
      } catch { /* keep walking */ }
    }
    dir = dirname(dir);
  }
  throw new Error('scoperun: package root not found');
}

export const ROOT = findRoot();
export const VERSION: string = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8')).version;
export const asset = (...parts: string[]) => join(ROOT, 'src', ...parts);
