# ngx-wizardkit - Project Instructions

## Overview
Building `ngx-wizardkit` - a fully dynamic, signal-based Angular wizard/stepper npm package. This is an open source library designed to be the best wizard component for Angular 17+ apps.

## Tech Stack
- **Monorepo**: Nx 20.x+ (integrated monorepo)
- **Framework**: Angular 19+ (standalone components, signals, new control flow)
- **Build**: ng-packagr for publishable library
- **Node**: 22 LTS
- **Package Manager**: npm
- **CI/CD**: GitHub Actions
- **Docs Site**: Angular demo app on GitHub Pages

## Project Structure
```
ngx-wizardkit/                    # Root (Nx workspace - NOT nested!)
├── apps/
│   └── demo/                 # Demo/docs Angular app (GitHub Pages)
├── libs/
│   └── ngx-wizardkit/            # The publishable library
│       ├── src/lib/          # Components, directives, services
│       ├── src/index.ts      # Public API barrel
│       ├── ng-package.json   # ng-packagr config
│       └── package.json      # npm package metadata
├── .claude/                  # Claude Code configuration
│   ├── skills/               # Custom slash commands
│   ├── agents/               # Specialized agents
│   ├── hooks/                # Hook scripts
│   └── rules/                # Path-specific rules
├── .github/                  # GitHub Actions, templates
├── nx.json                   # Nx workspace config
└── package.json              # Root package.json
```

## Angular Conventions

### MUST follow:
- **Standalone components only** - no NgModules
- **Signal inputs/outputs** - use `input()`, `output()`, `model()`, NOT `@Input()`/`@Output()`
- **New control flow** - use `@if`, `@for`, `@defer`, NOT `*ngIf`, `*ngFor`
- **inject() function** - NOT constructor injection
- **Content projection** - use `ng-content` and `contentChildren()` for step discovery
- **OnPush change detection** on all components
- **CSS custom properties** for theming - no hard-coded colors/sizes
- **Headless-first** - logic separate from presentation

### Library API Pattern:
```typescript
// Signal inputs (preferred)
title = input.required<string>();
linear = input(false);
activeStep = model(0);
stepChange = output<number>();
isLastStep = computed(() => this.activeStep() === this.steps().length - 1);
```

## Naming Conventions
- **Components**: `wizard-` prefix (e.g., `wizard-step`, `wizard-nav`)
- **Services**: Descriptive name + `Service` suffix
- **Models/Types**: PascalCase interfaces in `models/` directory
- **Files**: kebab-case (e.g., `wizard-step.component.ts`)

## Commands
- `nx build ngx-wizardkit` - Build the library
- `nx test ngx-wizardkit` - Run library tests
- `nx lint ngx-wizardkit` - Lint the library
- `nx serve demo` - Run the demo app
- `nx build demo` - Build demo for deployment
- `nx affected -t lint test build` - Run affected tasks

## Git Workflow
- Conventional commits: `feat:`, `fix:`, `docs:`, `refactor:`, `test:`, `chore:`
- Small, logical commits with clear messages
- Branch from `main` for features

## Key Architectural Decisions
1. **Headless core**: Logic-only wizard engine, no UI opinions in core
2. **Styled layer**: Default accessible theme using CSS custom properties
3. **Content projection**: Users define step content declaratively
4. **Signal-based state**: All wizard state managed via Angular signals
5. **Framework agnostic styling**: Works with Material, PrimeNG, Tailwind, or plain CSS
6. **Lazy steps**: Support @defer for heavy step content
7. **Branching**: Conditional steps via `[showWhen]` predicate
8. **Typed forms**: Integration with Angular typed reactive forms
