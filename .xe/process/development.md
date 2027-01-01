# Development Process for Xerilium AI Plugins

## Living Specification Principle

Specifications describe the desired end state, not a log of changes. Write as if building from scratch.

## Spec-First Development

1. Update the feature spec in `.xe/features/{feature-id}/spec.md`
2. Get design approval before implementation
3. Review at spec finalization and in the pull request

Plugin folders and listings are generated. Change them in the plugin's source repository.

## Test-Driven Development

1. Write failing tests, annotated `@req FR:{feature-id}/{requirement-id}`
2. Confirm they fail for the right reason
3. Write the minimum code
4. Confirm they pass
5. Check traceability

## Branching

- `xe/{rollout-id}` for Catalyst-executed work
- `{username}/{rollout-id}` for manual work

## Feature Documentation

Each feature in `.xe/features/{feature-id}/` has `spec.md` and, when needed, `design-decisions.md`.

Active work is tracked in `.xe/rollouts/rollout-{id}.md`. Delete it when the work is complete.

## Validation

- `node --test`
- `npx catalyst traceability {feature-id}`

## Testing Strategy

- Unit-test each check script; mock the network
- CI runs the checks on every pull request
