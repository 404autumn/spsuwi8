# spsuwi8 [swiˈeɪt]

![spsuwi8](assets/icon.png)

Pronounced “swee-eight” (스위에잇).

**Turn a software idea into a reviewed design, then build and verify it in your chosen project with your AI coding agent.**

spsuwi8 is a free, MIT-licensed AI development system for people starting their first software project and for developers who want a consistent way to plan, implement, inspect, test and resume work. It is not a new AI model, a hosted development service or a replacement for your coding agent. It uses the selected client's tools, account and native permissions. Choose it when you want help; your own project and ordinary development remain independent of spsuwi8.

## Install with your coding agent

**Recommended release: [v0.1.0-beta.7](https://github.com/404autumn/spsuwi8/releases/tag/v0.1.0-beta.7).** This recommendation is versioned at publication. New planning, installation and updates use the newest official published release, including prereleases, with no routine version choice. Use the [official homepage](https://404autumn.github.io/spsuwi8/) for current direct downloads; verify currentness using the [official Releases list](https://github.com/404autumn/spsuwi8/releases), not cached search results or GitHub's latest stable-release shortcut alone. [Matching installation guide](https://github.com/404autumn/spsuwi8/blob/v0.1.0-beta.7/docs/installation.md).

In your local Codex App or Claude Desktop Code session, send:

> https://github.com/404autumn/spsuwi8
>
> Install this for me.

Follow the [agent installation entry](https://github.com/404autumn/spsuwi8/blob/main/docs/install.md) to inspect the actual environment, prepare missing requirements with your approval, install the matching published release, and verify the live Plugin, Skill and MCP connection. The agent should do the work it can on your computer and guide you through any required approvals or manual steps. For manual installation use the matching guide. Earlier releases are retained for continuity, recovery or an explicitly agreed compatibility need; their commands and artifacts remain version-specific.

## What you can do

- Plan a project in ChatGPT or Claude Chat: research the problem, confirm the intended experience, review the Architecture and transfer the actual planning files when ready.
- Start directly in a supported coding agent if you already know what to build, or open an existing project to inspect and continue it.
- Transfer unfinished planning to a new chat, take planning into development, or return an existing project to planning. Compare suitable modifications, partial rebuilds and full rebuilds without assuming the old implementation must stay or go.
- Develop against your selected project's design, verify real changes and preserve project-owned continuity across sessions. Eight natural-language actions cover project start, continued development, Handoff, session restoration, mid-project audit, pre-test inspection, redesign and testing.

You choose the project, environment and material decisions. Native client approval and actual evidence matter: a successful diagnostic or AI assertion is not proof of a completed project.

## Choose your starting point

| I want to… | Use | Start here |
| --- | --- | --- |
| Research and design an idea | ChatGPT or Claude Chat | [Getting started](docs/getting-started.md#start-with-planning-recommended) |
| Build or continue an actual project | Codex App or Claude Desktop Code | [Installation and client support](docs/installation.md) |
| Learn what to ask after starting | Natural-language Missions | [User guide](docs/user-guide.md) |
| Fix an installation or execution problem | The selected client and matching release | [Troubleshooting](docs/troubleshooting.md) |

## Official downloads

For new use, download the current official files directly from the [official homepage](https://404autumn.github.io/spsuwi8/) (Korean by default, with an equal [English page](https://404autumn.github.io/spsuwi8/en/)) or the matching direct links below. These links are fixed to this README's release. If reading an older tagged README, return to the current homepage rather than using its outdated links for new work. For installation, do not choose GitHub's automatically generated Source code ZIP or tar.gz.

- Planning only: [Download planning TXT](https://github.com/404autumn/spsuwi8/releases/download/v0.1.0-beta.7/spsuwi8-0.1.0-beta.7-planning.txt), attach it to ChatGPT or Claude Chat and use the common request in [Getting started](docs/getting-started.md#start-with-planning-recommended). If the TXT cannot expose the complete required sections, use the [matching original-file ZIP](https://github.com/404autumn/spsuwi8/releases/download/v0.1.0-beta.7/spsuwi8-0.1.0-beta.7-planning-materials.zip) and attach the needed originals. No native installation is required.
- Coding agent: [Download development TGZ](https://github.com/404autumn/spsuwi8/releases/download/v0.1.0-beta.7/spsuwi8-0.1.0-beta.7.tgz) and [SHA256SUMS.txt](https://github.com/404autumn/spsuwi8/releases/download/v0.1.0-beta.7/SHA256SUMS.txt) from the **same release**. Verify downloads and follow the matching installation guide.
- Source builders: the matching tag contains the public source and tests. Normal users should use the published archives, not rebuild from source.

Use one of the [two development environments](docs/installation.md#choose-your-development-environment): Codex App or Claude Desktop Code. Their CLIs are used in a terminal to install and manage the Plugin. From beta.5 releases contain only the Codex and Claude Code Plugins; Cursor and Antigravity Plugins remain only in beta.4 and earlier releases. The guide covers provider requirements and actual spsuwi8 verification. Follow only the selected native installation path. For agent-led installation, let the agent inspect the actual environment and prepare missing prerequisites with approval; for manual installation, follow the matching guide. General-chat planning does not require local environment detection or GitHub access.

## Compatibility, cost and beta limits

The public beta requires no spsuwi8 account, enrollment or central telemetry. AI providers set their own subscription, usage and account requirements. The installed coding-agent runtime requires Node.js 22 or later; Git is needed for Local Git operations. See [installation](docs/installation.md) for client and hook compatibility, registration, and the distinction between earlier observations and current release qualification. App and CLI acceptance are separate. General chat is planning-only, not installed Core execution.

Use a recoverable project, check the target and review permissions before authorizing beta changes. Open your version in [Releases](https://github.com/404autumn/spsuwi8/releases) to see what was checked for each desktop app and what remains unverified.

The [release manifest](release-manifest.json) identifies the version, length and SHA-256 of the 21 original planning and workflow files. The matching planning TXT and original-file ZIP preserve these originals and applicable guidance and legal notices. The TXT is a derived presentation, not a second contract or proof that the AI has read every source. The full public source includes the runtime, the Claude Code and Codex Skills, build and package tests; to build from that source, use Node.js 22+ and run `npm ci`, `npm run validate` and `npm run pack:preview`. The built archive is in `dist/`. A local build is not the published artifact unless its bytes are independently matched.

## License and feedback

[MIT license](LICENSE) · [Third-party notices](THIRD_PARTY_NOTICES.md) · [GitHub Issues](https://github.com/404autumn/spsuwi8/issues) · [Private security reports](https://github.com/404autumn/spsuwi8/security/advisories/new) · 404autumn.dev@gmail.com

Feedback is voluntary. Do not include credentials, sensitive information or private project materials in public reports.
