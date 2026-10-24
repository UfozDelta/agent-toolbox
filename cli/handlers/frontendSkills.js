import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { existsSync } from 'node:fs';
import { copyDir } from '../lib/files.js';

// Frontend/animation/design skills bundled in cli/skills. Copied into the target
// project's .claude/skills/ (existing files are never overwritten).
export const meta = {
  key: 'frontendSkills',
  label: 'Frontend skills',
  kind: 'addon',
};

const here = dirname(fileURLToPath(import.meta.url)); // cli/handlers
const SKILLS_SRC = join(here, '..', 'skills');

export async function run({ cwd }) {
  if (!existsSync(SKILLS_SRC)) {
    throw new Error(`frontend skills source not found at ${SKILLS_SRC}`);
  }
  copyDir(SKILLS_SRC, join(cwd, '.claude', 'skills'), { force: false });
}
