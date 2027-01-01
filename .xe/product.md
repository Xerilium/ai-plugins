# Product Vision

## Purpose

Xerilium AI Plugins is the public marketplace for Xerilium plugins for AI coding agents. People add it once and install any listed plugin. Plugin source and releases live in each plugin's own repository, not here.

## Product Strategy

1. Every listed plugin installs
2. Support the Agent Plugins standard, not one AI tool
3. Hold many plugins

## Design Principles

**Every listing works**
A broken install costs more than a late one. Do not publish a listing that cannot install.

**Generated, not hand-edited**
Each plugin's release writes its folder and listing. Change content at the source.

**Vendor-neutral**
Follow the Agent Plugins standard first. Add tool-specific files only where a tool needs them.

## Personas

- **Plugin user**: Installs Xerilium plugins in an AI coding agent and needs each install to work.
- **Maintainer**: Publishes and reviews plugin listings and needs bad changes stopped before merge.

## Scenarios

### FR:install: Install a listed plugin

Plugin user needs to install any listed plugin so that they can use it at once.

### FR:publish: Publish a plugin listing

Maintainer needs to publish a plugin from its source repository so that the listing stays accurate.

## Team

**Team leads:**

- **Product Manager**: @flanakin
- **Architect**: @flanakin
- **Engineer**: @flanakin

**AI agents:**

- **Architect** (`catalyst:architect`): Owns system structure, technology choices, quality attributes, and technical design decisions.
- **Engineer** (`catalyst:engineer`): Builds, tests, and fixes code to the feature spec and architecture.
- **Product Manager** (`catalyst:product-manager`): Owns vision, scope, priority, and feature specs. Accepts results.

**AI platforms:**

- Claude Code
