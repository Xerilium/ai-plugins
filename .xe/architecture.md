# System Architecture for Xerilium AI Plugins

## Overview

A content repository: plugin folders plus a marketplace listing. It ships no service.

For engineering principles, see [`.xe/engineering.md`](engineering.md). For the development process, see [`.xe/process/development.md`](process/development.md).

## Technology Stack

### Development Technologies

| Aspect            | Details                                    |
| ----------------- | ------------------------------------------ |
| Languages         | TypeScript, Markdown, JSON                 |
| Dev Env           | Node.js, pnpm                              |
| AI Coding         | Claude Code with Catalyst                  |
| Test Framework    | Node.js built-in test runner (`node:test`) |
| DevOps Automation | GitHub Actions                             |
| Distribution      | GitHub (marketplace), npm (packages)       |

## Repository Structure

```text
{root}/
├── .claude-plugin/   # Marketplace listing
├── {plugin-name}/    # One generated folder per plugin
├── scripts/          # Repository checks
└── .github/          # Workflows
```

## Technical Architecture Patterns

None yet.
