# Project Instructions & Agent Rules

## Core Rules

1. **Package Manager: Bun**
   - **Always** use `bun` throughout this project for all package management, script execution, and development tasks.
   - Examples:
     - `bun install` / `bun add <package>` / `bun add -d <package>`
     - `bun run dev`
     - `bun run build`
     - `bun run lint`
   - Do NOT use npm, yarn, or pnpm.

2. **Framework & Stack**
   - **Vite 8**
   - **React 19**
   - **TypeScript**
   - Plain CSS in `src/page`

3. **Git Workflow**
   - Make atomic, descriptive git commits for each milestone or component update.
   - Commit on `main` and push straight to `main` on GitHub (`mahmudbuilds/portfolio`). Do not create feature branches or pull requests unless asked.
   - Run `bun run build` before pushing, because `main` deploys to production.

4. **Writing Style: Humanizer**
   - Follow the `humanizer` skill (`.agents/skills/humanizer/SKILL.md`) for all prose, UI copy, documentation, and replies.
   - Preserve code blocks, commands, paths, identifiers, data, direct quotations, and link targets.
