<div align="center">

<img src="docs/hero.svg" alt="ufoz-toolbox: run npx ufoz-tools, pick the tools you want, and they are set up inside your project." width="100%">

</div>

My personal Claude Code toolkit. Run one command in a project, pick what you
want, done. Everything installs into that project — nothing is machine-wide.

## Quick start

    npx ufoz-tools

It asks yes/no for each tool, then installs only what you picked. Safe to
re-run; it never overwrites your files.

> Run it in a normal terminal, not inside a Claude Code session.

## What you can pick

| Tool | What you get |
|------|--------------|
| Harness | Claude plans, a cheap model writes the code, a script checks it |
| Caveman | Shorter, cheaper agent replies |
| Karpathy CLAUDE.md | Sensible coding rules for the agent |
| Supabase MCP | Supabase connected to Claude |
| Ponytail | Keeps the agent's code minimal |
| Frontend skills | 11 animation and UI-design skills |
| Portal | Deploy a Docker project to your own subdomain |
| Graphify | A knowledge graph of your codebase |
| React-Doctor | React audit skill |

Portal needs Python 3.11+ and Docker. If something's missing, the wizard tells
you before changing anything.

## Or use it as a plugin

Just want the frontend skills and the deploy agent, no wizard?

    /plugin marketplace add UfozDelta/agent-toolbox
    /plugin install ufoz@ufoz

You get `/ufoz:animate`, `/ufoz:prototype` and friends, plus the
`portal-deployer` agent (it needs Portal installed — the wizard does that).

## Hacking on it

    claude --plugin-dir ./      # try the plugin locally
    cd cli && npm install
    node index.js               # try the wizard
