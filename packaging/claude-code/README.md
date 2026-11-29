# spsuwi8 — Claude Code beta

This is a Claude Code Plugin for the **free public beta**, not a public Marketplace listing. It provides the `/spsuwi8` Skill, a version-pinned local MCP runtime for source diagnostics and explicit Core Mission invocation and return, and an optional guarded native Local Git checkpoint route used only when a protected Core-admitted commit is explicitly required; ordinary development and commits use Claude Code's own tools and permissions. Installing it does not select a project, grant permissions, or prove that a Mission can execute.

## Prerequisites

- Claude Code CLI or the Code tab in Claude Desktop with native Plugin support.
- Node.js 22 or later for the bundled runtime; Git for Local Git project operations.
- An explicitly selected project and applicable client and project permissions for any file or Git operation.

## Local installation and use

For a locally extracted beta package, register its parent Marketplace folder with `claude plugin marketplace add <extracted-package-path>`, then install `spsuwi8@spsuwi8-dev-local` with `claude plugin install spsuwi8@spsuwi8-dev-local --scope user`. Open a project in Claude Code and invoke `/spsuwi8`.

`source_doctor` checks pinned source integrity; `local_git_project_probe` observes read-only Git metadata. Neither grants permission. The client owns native permission prompts and Plugin updates/removal. A successful diagnostic, authorized file write, or checkpoint readback does not by itself establish whole-Mission acceptance.

The product's `spsuwi8 setup`, `update`, and `uninstall` CLI commands and a public spsuwi8 Marketplace listing are **not available** in this beta.
