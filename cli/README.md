# ufoz-tools

One-shot setup wizard that installs a chosen set of Claude Code tools into the
current project — delegating to each tool's own official installer instead of
reimplementing them.

## Usage

Run it inside the project you want to set up:

    npx ufoz-tools

It's interactive: answer Yes/No per tool, then it does the rest. Requires
Node ≥18.

## What it installs

Everything installs **per-project** — nothing is machine-wide.

**Features**

| Choice | What it does |
|--------|--------------|
| Harness | copies the plan/execute kit (`.harness/`, `.claude/`, `.pi/`, `.opencode/`, `CLAUDE.md`, `AGENTS.md`) — Claude plans, a cheap executor codes, a Python runner checks each task. Existing files are kept |
| Caveman | runs `npx github:JuliusBrussee/caveman -- --only claude` |
| Karpathy CLAUDE.md | writes an opinionated `CLAUDE.md` (appends, never clobbers) |
| Supabase MCP | writes a Supabase server block to `.mcp.json` (token gitignored) |
| Ponytail | runs `claude plugin install ponytail@ponytail` (project scope) |

**Addons**

| Choice | What it does |
|--------|--------------|
| Frontend skills | copies 11 animation/UI-design skills into `.claude/skills/` |
| Portal | creates `.venv`, installs the bundled `portal` package, adds the `portal-deployer` agent to `.claude/agents/` (Python ≥3.11 + Docker; put `CLOUDFLARE_API_TOKEN` in `.env`) |
| Graphify | `uv\|pipx\|pip install graphifyy` + `graphify install --project` |
| React-Doctor | runs `npx react-doctor@latest install` |

## Safe by design

All writes are non-destructive and the wizard is idempotent (safe to re-run).
If a required runtime (npm/npx/uv/pipx/pip, the `claude` CLI for Ponytail, or
Python ≥3.11 + Docker for Portal) for a selected tool is missing, it aborts **before**
making any changes and tells you what to install.

> Run the wizard in a plain terminal, not inside a Claude Code session — Ponytail
> installs via the `claude` CLI, which can't be nested.

## More

Part of [ufoz-toolbox](https://github.com/UfozDelta/agent-toolbox) — see the
repo for full docs and the `ufoz` Claude Code plugin.
