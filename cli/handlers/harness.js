import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { existsSync } from 'node:fs';
import { copyDir } from '../lib/files.js';
import { log } from '../lib/log.js';

// Plan/execute harness: Claude plans, a cheap executor writes code, a Python
// runner checks every task. The kit (.harness/, .claude/, .pi/, .opencode/,
// CLAUDE.md, AGENTS.md ...) is bundled in cli/assets/harness and copied into the
// project. Existing files are never overwritten, so a project's own CLAUDE.md wins.
export const meta = {
  key: 'harness',
  label: 'Harness',
  kind: 'feature',
};

const here = dirname(fileURLToPath(import.meta.url)); // cli/handlers
const KIT_SRC = join(here, '..', 'assets', 'harness');

export async function run({ cwd }) {
  if (!existsSync(KIT_SRC)) {
    throw new Error(`harness kit not found at ${KIT_SRC}`);
  }
  copyDir(KIT_SRC, cwd, { force: false });
  log.dim('Harness kit copied (existing files kept). Read .harness/README.md to start.');
}
