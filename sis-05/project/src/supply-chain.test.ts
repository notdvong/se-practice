import { describe, expect, test } from 'vitest';
import pkg from '../package.json';

// The lockfile is read through Vite's glob import, so a missing file is an empty object, not a crash.
type LockFile = { lockfileVersion: number; packages: Record<string, { version?: string }> };
const found = import.meta.glob<LockFile>('../package-lock.json', { eager: true, import: 'default' });
const lockfile: LockFile | undefined = found['../package-lock.json'];

describe('supply chain and dev server (SIS 05 register)', () => {
  test('R1 the dev server listens on localhost only, not on every network interface', () => {
    expect(pkg.scripts.dev).not.toMatch(/--host|0\.0\.0\.0/);
  });

  test('R2 a package-lock.json pins the installed versions, including transitive ones', () => {
    expect(lockfile, 'package-lock.json is missing').toBeDefined();
    expect(lockfile?.lockfileVersion).toBeGreaterThanOrEqual(2);
    expect(lockfile?.packages['node_modules/vitest']?.version).toBe(pkg.devDependencies.vitest);
    expect(lockfile?.packages['node_modules/react']?.version).toBe(pkg.dependencies.react);
    expect(lockfile?.packages['node_modules/tinypool']?.version, 'a transitive dependency is pinned').toMatch(/^\d+\.\d+\.\d+$/);
  });
});
