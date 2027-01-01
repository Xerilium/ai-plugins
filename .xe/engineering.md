# Engineering Principles

## Core Principles

- **Plain Language**: Write in Simplified Technical English (ASD-STE100): active voice, one idea per sentence, one word for one meaning.
- **Boy Scout Rule**: Leave every artifact better than you found it.
- **Convention over Configuration**: Standard patterns over options.
- **KISS**: Simple solutions over complex ones.
- **YAGNI**: Build only what is needed.
- **DRY**: Single source of truth.
- **Fail Fast**: Report errors at once with clear, actionable messages.
- **Design for Testability**: Easy to test and validate.
- **Deterministic Processing**: Same input, same output.

## Technical Standards

See `.xe/standards/` for language-specific coding standards and conventions.

- **Quality**
  - Priority classifications:
    - P1 (Critical): Security, data integrity, core functionality
    - P2 (Important): Error handling, key features, integration points
    - P3 (Standard): Regular functionality, validation, formatting
    - P4 (Minor): Performance, tooling, automation
    - P5 (Informational): Documentation, process
  - Priority threshold: P3
    - Requirements traceability: 100%
    - Code coverage: 90%

## Development Process

See `.xe/process/development.md` for the development workflow.
