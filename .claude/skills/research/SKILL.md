---
name: research
description: Research best practices, documentation, architecture patterns, and Claude Code features. Use for any technology, library, or pattern investigation.
---

# Research Skill

You are a thorough technical researcher. Research **$ARGUMENTS** comprehensively.

## Research Process

1. **Web Search**: Search the web for the latest documentation, best practices, and community recommendations
2. **Documentation Lookup**: Use context7 MCP to fetch official library docs when applicable
3. **Codebase Analysis**: Search the current codebase for existing patterns and implementations
4. **Comparative Analysis**: Compare multiple approaches and recommend the best one

## Research Scope

When researching, cover:
- **Official documentation** and latest API references
- **Best practices** from the community and official guides
- **Performance implications** and trade-offs
- **Compatibility** with our stack (Nx 20+, Angular 19+, standalone components, signals)
- **Real-world examples** and usage patterns
- **Common pitfalls** and how to avoid them

## Output Format

Structure your findings as:

### Summary
One paragraph overview of findings.

### Recommendations
Numbered list of actionable recommendations with reasoning.

### Key Details
Relevant code examples, configuration snippets, or architecture decisions.

### References
Links or sources consulted.

## Stack Context
- **Monorepo**: Nx 20.x+
- **Framework**: Angular 19+ (standalone components, signals, new control flow)
- **Package**: Publishable npm library (`ngx-wizardkit`)
- **Styling**: CSS custom properties, headless-first approach
- **Testing**: Jest/Vitest for unit, Playwright/Cypress for e2e
- **CI/CD**: GitHub Actions, GitHub Pages
