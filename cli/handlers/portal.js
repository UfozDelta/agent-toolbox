import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { existsSync, copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { runOrThrow } from '../lib/exec.js';
import { pythonAtLeast } from '../lib/runtimes.js';
import { writeIfMissing, ensureGitignore } from '../lib/files.js';

// Portal = deploy a dockerized project behind a per-project Cloudflare Tunnel.
// Installed per-project: the bundled Python package goes into <project>/.venv
// (nothing global), plus the portal-deployer agent in .claude/agents/.
// Portal reads CLOUDFLARE_API_TOKEN from the environment or a .env found by
// walking up from the cwd, so a .env in the project root is enough.
export const meta = {
  key: 'portal',
  label: 'Portal',
  kind: 'addon',
};

const here = dirname(fileURLToPath(import.meta.url)); // cli/handlers
const PORTAL_SRC = join(here, '..', 'assets', 'portal');

export async function run({ cwd }) {
  const py = pythonAtLeast(11); // preflight guarantees non-null
  if (!py) throw new Error('no CPython ≥3.11 with pip found');

  const venv = join(cwd, '.venv');
  if (!existsSync(venv)) {
    await runOrThrow(py, ['-m', 'venv', venv], { cwd });
  }
  const venvPy = join(venv, process.platform === 'win32' ? 'Scripts' : 'bin',
    process.platform === 'win32' ? 'python.exe' : 'python');
  await runOrThrow(venvPy, ['-m', 'pip', 'install', PORTAL_SRC], { cwd });

  const agentDir = join(cwd, '.claude', 'agents');
  mkdirSync(agentDir, { recursive: true });
  const agentDest = join(agentDir, 'portal-deployer.md');
  if (!existsSync(agentDest)) {
    copyFileSync(join(PORTAL_SRC, 'portal-deployer.md'), agentDest);
  }

  writeIfMissing(join(cwd, '.env.example'), readFileSync(join(PORTAL_SRC, '.env.example'), 'utf8'));
  ensureGitignore(cwd, '.env');
  ensureGitignore(cwd, '.venv');
}
