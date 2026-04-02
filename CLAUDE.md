<!-- nx configuration start-->
<!-- Leave the start & end comments to automatically receive updates. -->

# Nx Workspace Guidelines

- When running tasks, always use `nx` (e.g., `npx nx build`, `npx nx test`, `npx nx affected`)
- Use `npx nx affected -t lint test build` to run only changed projects
- Use `npx nx show project <name>` to view project configuration
- NEVER guess CLI flags - check `--help` first when unsure

<!-- nx configuration end-->

# ngx-wizardkit Project

See `.claude/CLAUDE.md` for full project instructions, conventions, and architecture decisions.

## Quick Reference
- **Build library**: `npx nx build ngx-wizardkit`
- **Test library**: `npx nx test ngx-wizardkit`
- **Lint library**: `npx nx lint ngx-wizardkit`
- **Serve demo**: `npx nx serve demo`
- **All affected**: `npx nx affected -t lint test build`
