---
paths:
  - "**/*.spec.ts"
---

# Testing Rules

- Use describe() and it() blocks with clear descriptions
- Test component behavior, not implementation details
- Test signal inputs/outputs and their reactive behavior
- Test accessibility: keyboard navigation, ARIA attributes, focus management
- Mock external dependencies, not internal services
- Aim for >80% code coverage on library code
- Test both linear and non-linear wizard flows
- Test edge cases: empty wizard, single step, dynamic step add/remove
