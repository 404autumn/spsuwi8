# spsuwi8 — Claude Code beta

![spsuwi8](assets/icon.png)

This is a Claude Code Plugin for the **free public beta**, not a public Marketplace listing. It provides the spsuwi8 Skill (`/spsuwi8:spsuwi8`), a version-pinned local MCP runtime for source diagnostics and explicit Core Mission invocation and return, and an optional guarded native Local Git checkpoint route used only when a protected Core-admitted commit is explicitly required; ordinary development and commits use Claude Code's own tools and permissions. Installing it does not select a project, grant permissions, or prove that a Mission can execute.

## Prerequisites

- Claude Code CLI or the Code tab in Claude Desktop with native Plugin support; Claude Code v2.1.295+ for the bundled guarded command hook ([official hook reference](https://code.claude.com/docs/en/hooks#block-the-action-when-a-hook-fails)).
- Node.js 22 or later for the bundled runtime; Git for Local Git project operations.
- An explicitly selected project and applicable client and project permissions for any file or Git operation.

## Local installation and use

For a locally extracted beta package, register its parent Marketplace folder with `claude plugin marketplace add <extracted-package-path>`, then install `spsuwi8@spsuwi8` with `claude plugin install spsuwi8@spsuwi8 --scope user`. Keep the extracted package at its registered path, confirm the effective Plugin with `claude plugin list`, then reload the Code tab or start a fresh CLI session. Open the intended project (not the Plugin folder) in Claude Code and invoke `/spsuwi8:spsuwi8`. Read the matching [release installation guide](https://github.com/404autumn/spsuwi8/releases) for download verification, lifecycle and beta limits.

`source_doctor` checks pinned source integrity; `local_git_project_probe` observes read-only Git metadata. Neither grants permission. The client owns native permission prompts and Plugin updates/removal. A successful diagnostic, authorized file write, or checkpoint readback does not by itself establish whole-Mission acceptance.

The product's `spsuwi8 setup`, `update`, and `uninstall` CLI commands and a public spsuwi8 Marketplace listing are **not available** in this beta.
