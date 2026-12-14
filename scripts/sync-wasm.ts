import { execFile } from 'node:child_process';
import { existsSync } from 'node:fs';
import { copyFile, mkdir, mkdtemp, rename, rm } from 'node:fs/promises';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';

const birdie = fileURLToPath(new URL('../../birdie/', import.meta.url));
const output = fileURLToPath(new URL('../public/wasm/', import.meta.url));
const shim = join(output, 'birdie.js');
const run = promisify(execFile);

await mkdir(output, { recursive: true });
const staging = await mkdtemp(join(output, '.sync-'));
try {
  const target = 'wasm32-unknown-unknown';
  await run('cargo', ['build', '--locked', '--release', '--lib', '--target', target, '--target-dir', 'target'], {
    cwd: birdie,
    // Keep local toolchain and registry paths out of the public binary.
    env: { ...process.env, CARGO_ENCODED_RUSTFLAGS: `--remap-path-prefix=${homedir()}=~` },
  });
  await run('wasm-bindgen', [
    join(birdie, 'target', target, 'release', 'birdie.wasm'),
    '--target', 'no-modules', '--no-modules-global', 'birdie',
    '--out-dir', staging, '--no-typescript', '--omit-default-module-path',
  ]);

  const backup = join(staging, 'previous-birdie.js');
  const hadShim = existsSync(shim);
  if (hadShim) await copyFile(shim, backup);
  await rename(join(staging, 'birdie.js'), shim);
  try {
    await rename(join(staging, 'birdie_bg.wasm'), join(output, 'birdie.wasm'));
  } catch (error) {
    if (hadShim) await rename(backup, shim);
    else await rm(shim, { force: true });
    throw error;
  }

  console.log('Synced birdie.wasm and birdie.js to public/wasm.');
} finally {
  await rm(staging, { recursive: true, force: true });
}
