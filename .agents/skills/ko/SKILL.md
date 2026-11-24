---
name: ko
description: Automatically run all test suites, typechecks, stage changes, generate a thorough conventional commit message, and push to the remote repository. Trigger when the user types /ko, "ko", "test commit push", or asks to test, commit, and push.
---

# Quick Ship: Test, Commit, and Push (`/ko`)

Use this skill whenever the user invokes `/ko`, `ko`, or requests to test, commit, and push code changes across any project.

## Workflow Procedures

### 1. Pre-Flight Verification (Tests & Build)

Always verify that code builds and tests pass cleanly before staging anything. Never push broken code.

1. **Auto-detect and run project validation:**
    - **Node.js / Web projects:**
        - Check `package.json` for scripts. Run the repository's verification command if available:
            - If `npm run validate` exists, run `npm run validate`.
            - Otherwise, run available test and typecheck scripts: e.g. `npm test` and `npm run typecheck` (or `npm run build` / `npm run lint`).
        - **Multi-package / Client-Server split (e.g. Mood Palette):**
            - If separate `client/` and `server/` directories exist, run the respective test/build scripts in both (e.g., `cd server && npm test` and `cd client && npm run build`).
        - **Monorepos:** Run the workspace test/build command (e.g. `pnpm test`, `turbo run test`).
    - **Python projects:**
        - Run `pytest` or `poetry run pytest` / `uv run pytest` if tests exist.
    - **Rust projects:**
        - Run `cargo test` and `cargo check`.
    - **Go projects:**
        - Run `go test ./...`.
    - **Other languages/stacks:**
        - Inspect project root, CI configs, or README to determine the standard test/build command.

2. **Fail-Fast Requirement:**
    - If any test, typecheck, or build fails: **Stop immediately**. Do not stage, commit, or push.
    - Report the exact failure, failing test or file, and stack trace to the user.

### 2. Inspect Changes

1. Check repository status:
    ```bash
    git status
    ```
2. Inspect diffs across modified and untracked files:
    ```bash
    git diff
    ```
    Understand the precise intent, context, and scope of all changes.

### 3. Stage and Commit

1. Stage modified and newly created files:
    ```bash
    git add -A
    ```
2. Write a comprehensive, well-structured Conventional Commit message:
    - Format: `<type>(<scope>): <concise subject in imperative mood>`
        - Common types: `feat`, `fix`, `refactor`, `test`, `style`, `docs`, `chore`, `perf`.
    - Detailed body:
        - Clear explanation of the motivation and reasoning behind the change.
        - Bullet points detailing key modifications per component/subsystem.
        - Mention fixes, optimizations, edge-case protections, and test additions.
    - **Strict Rule**: Never use em dashes (`—`) anywhere in commit messages, comments, documentation, or code. Use standard hyphens (`-`), en dashes (`–`), colons (`:`), or pipes (`|`).

### 4. Push to Remote

1. Determine the current active branch:
    ```bash
    git branch --show-current
    ```
2. Push changes to the tracking remote:
    ```bash
    git push origin <branch>
    ```

### 5. Final Confirmation

Report the following clearly to the user:

- Test and build verification summary (passed commands).
- The commit hash and message summary.
- The branch pushed to and remote tracking status.
