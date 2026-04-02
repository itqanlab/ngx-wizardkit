---
paths:
  - "libs/**/*.ts"
  - "apps/**/*.ts"
---

# Angular Component Rules

- Use standalone components exclusively (standalone: true)
- Use signal inputs: `input()`, `input.required()` instead of `@Input()`
- Use signal outputs: `output()` instead of `@Output()`
- Use `model()` for two-way binding
- Use `computed()` for derived state
- Use `inject()` function, not constructor injection
- Use `contentChildren()` / `viewChildren()` signal queries
- Use `@if`, `@for`, `@defer` control flow (not structural directives)
- Set `changeDetection: ChangeDetectionStrategy.OnPush` on all components
- Prefix selectors with `wizard-` for library components
