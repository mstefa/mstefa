# Guidelines for AI Coding Assistants

Welcome! This file provides essential information about the repository structure, tools, developer workflows, and rule constraints to help you pair program effectively.

## Technology Stack & Environment

* **Node.js**: `v26.x` (pinned in `.nvmrc`, managed via NVM, which is lazy-loaded in the user's shell profile). Sourcing `~/.nvm/nvm.sh` is required to access `node`, `pnpm`, or `npm` in non-interactive sessions.
* **Package Manager**: **`pnpm`** (do not use `npm` or `yarn`).
* **Framework**: Next.js 16 (configured for Static Site Generation - SSG).
* **Styling**: Sass (`.scss`).
* **Linter**: ESLint 9+ with Flat Config (`eslint.config.mjs`).
* **Test Runner**: Vitest.

---

## Directory Structure & Architecture

The project is structured according to **Clean Architecture** patterns:

* **`src/domain/`**: Pure domain entities and TypeScript types. No dependencies on frameworks or libraries.
* **`src/infrastructure/`**: Implementation of adapters (such as reading JSON data from the filesystem).
* **`src/app/`**: Next.js App Router presentation layer. Note: dynamic routing parameters (`params`) are asynchronous in Next.js 15+ and must be awaited.
* **`src/components/`**: Decoupled React UI components.
* **`src/resources/`**: SVG icons and shared visual assets imported by components.
* **`docs/`**: Holds architecture guidelines, documentation, and implementation plans.

---

## Developer Commands

Always run these commands with NVM sourced:

```bash
# Load NVM and switch to the version in .nvmrc (if not present in the subshell PATH)
export NVM_DIR="$HOME/.nvm" && [ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh" && nvm use

# Install dependencies
pnpm install

# Run development server
pnpm dev

# Build the project
pnpm build

# Lint the codebase
pnpm lint

# Run unit tests
pnpm test
```

---

## Source Control Constraints

* **Commit Rules**: Never commit autonomously. Always obtain explicit user confirmation before staging (`git add`) or committing (`git commit`).
* **Changelog Updates**: Whenever requested to commit changes, document the changes in the changelog (`CHANGELOG.md`) first. The item or items must be added to the changelog before committing.
* **Double-Check Protocol**: Even when requested to commit, always perform a final review first:
  1. Ensure the changelog (`CHANGELOG.md`) is updated with the changes made.
  2. Run `git status`.
  3. Show `git diff HEAD` (or cached changes).
  4. Propose the commit message for final approval.
* **Push Rules**: Ask for explicit confirmation before pushing changes to the remote repository.


<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
