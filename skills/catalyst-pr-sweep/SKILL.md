---
name: catalyst-pr-sweep
description: Sweep every open PR involving you by role, update the ones you author, review the ones waiting on you, and report only the decisions that need you
---

> **Setup**: If `node_modules/@xerilium/catalyst/package.json` doesn't exist, run `npx -y -p @xerilium/catalyst catalyst-bootstrap` before continuing. In the Catalyst repo itself (`src/resources/` exists), read every `node_modules/@xerilium/catalyst/` path from `src/resources/` instead.

# Sweep Pull Requests

Execute @node_modules/@xerilium/catalyst/playbooks/sweep-pull-requests.md

Map inputs:

- Arguments → `pr-numbers`, `scope`, and `execution-mode`
- `ai-platform` → your AI platform's name (e.g., "Copilot", "Cursor", "Codex")
