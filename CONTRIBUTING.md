# Contributing to ngx-wizardkit

Thank you for your interest in contributing to ngx-wizardkit! This guide will help you get started.

## Development Setup

### Prerequisites

- Node.js 22 LTS
- npm 10+
- Git

### Getting Started

1. Fork the repository
2. Clone your fork:
   ```bash
   git clone https://github.com/<your-username>/ngx-wizardkit.git
   cd ngx-wizardkit
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Create a feature branch:
   ```bash
   git checkout -b feat/my-feature
   ```

### Development Commands

| Command | Description |
|---------|-------------|
| `npx nx serve demo` | Run the demo app |
| `npx nx build ngx-wizardkit` | Build the library |
| `npx nx test ngx-wizardkit` | Run library tests |
| `npx nx lint ngx-wizardkit` | Lint the library |
| `npx nx affected -t lint test build` | Run affected tasks |

## Commit Convention

We use [Conventional Commits](https://www.conventionalcommits.org/):

- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation changes
- `refactor:` - Code refactoring
- `test:` - Adding or updating tests
- `chore:` - Maintenance tasks

Examples:
```
feat: add conditional step visibility with showWhen input
fix: resolve keyboard navigation when steps are disabled
docs: add branching wizard example to demo app
```

## Pull Request Process

1. Ensure your code follows the project's Angular conventions (standalone components, signals, OnPush)
2. Write or update tests for your changes
3. Run `npx nx affected -t lint test build` to verify everything passes
4. Update documentation if needed
5. Submit your PR with a clear description of the changes

### PR Checklist

- [ ] Code follows Angular 19+ patterns (standalone, signals, new control flow)
- [ ] Tests added/updated
- [ ] Lint passes
- [ ] Build succeeds
- [ ] Documentation updated (if applicable)
- [ ] Accessibility considered (keyboard nav, ARIA, screen readers)

## Code Style

- **Standalone components only** (no NgModules)
- **Signal inputs/outputs** (`input()`, `output()`, `model()`)
- **New control flow** (`@if`, `@for`, `@defer`)
- **OnPush change detection** on all components
- **CSS custom properties** for theming
- See `.claude/CLAUDE.md` for full conventions

## Reporting Issues

- Use the GitHub issue templates
- Include reproduction steps
- Specify Angular and ngx-wizardkit versions

## License

By contributing, you agree that your contributions will be licensed under the MIT License.
