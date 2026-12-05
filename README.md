# spsuwi8 [swiˈeɪt]

![spsuwi8](assets/icon.png)

Pronounced “swee-eight” (스위에잇).

**Turn a software idea into a reviewed design, then build and verify it in your chosen project with your AI coding agent.**

spsuwi8 is a free, MIT-licensed AI development system for people starting their first software project and for developers who want a consistent way to plan, implement, inspect, test and resume work. It is not a new AI model, a hosted development service or a replacement for your coding agent. It uses the selected client's tools, account and native permissions.

## What you can do

- Plan a project in ChatGPT, Claude Chat or Gemini Chat: research the problem, confirm the intended experience, review the Architecture and transfer the actual planning files when ready.
- Start directly in a supported coding agent if you already know what to build, or open an existing project to inspect and continue it.
- Develop against your selected project's design, verify real changes and preserve project-owned continuity across sessions. Eight natural-language actions cover project start, continued development, Handoff, session restoration, mid-project audit, pre-test inspection, redesign and testing.

You choose the project, environment and material decisions. Native client approval and actual evidence matter: a successful diagnostic or AI assertion is not proof of a completed project.

## Choose your starting point

| I want to… | Use | Start here |
| --- | --- | --- |
| Research and design an idea | ChatGPT, Claude Chat or Gemini Chat | [Getting started](docs/getting-started.md#start-with-planning-recommended) |
| Build or continue an actual project | Codex App or Claude Desktop Code | [Installation and client support](docs/installation.md) |
| Learn what to ask after starting | Natural-language Missions | [User guide](docs/user-guide.md) |
| Fix an installation or execution problem | The selected client and matching release | [Troubleshooting](docs/troubleshooting.md) |

## Official downloads

From this public GitHub repository, select [Releases](https://github.com/404autumn/spsuwi8/releases), open the exact published version you want (including prereleases), and expand **Assets** to download the files below. GitHub's latest stable release shortcut may omit prereleases. The [official homepage](https://404autumn.github.io/spsuwi8/) (Korean by default, with an equal [English page](https://404autumn.github.io/spsuwi8/en/)) provides the same release assets and installation guidance; you can download and follow the guides directly from GitHub without visiting the homepage. For installation, do not choose GitHub's automatically generated Source code ZIP or tar.gz.

- Planning only: download the published versioned `spsuwi8-*-planning.txt`, attach it to ChatGPT, Claude Chat or Gemini Chat and use the common request in [Getting started](docs/getting-started.md#start-with-planning-recommended). If TXT is not available or cannot expose the complete required sections, use the matching `spsuwi8-*-planning-materials.zip` and attach the needed original files. No native installation is required.
- Coding agent: download the versioned `spsuwi8-*.tgz`, and `SHA256SUMS.txt` from the **same release**. Verify the archive before extraction and follow the client-specific installation guide.
- Source builders: the matching tag contains the public source and tests. Normal users should use the published archives, not rebuild from source.

Choose one of the [two development environments](docs/installation.md#choose-your-development-environment) yourself: Codex App or Claude Desktop Code. Their CLIs are used in a terminal to install and manage the Plugin. From beta.5 releases contain only the Codex and Claude Code Plugins; Cursor and Antigravity Plugins remain only in beta.4 and earlier releases. The guide covers provider requirements and actual spsuwi8 verification. Follow only the selected native installation path; no automatic environment detection or GitHub access from general chat is required. An assistant may help with the matching files or guides it can actually read.

## Compatibility, cost and beta limits

The public beta requires no spsuwi8 account, enrollment or central telemetry. AI providers set their own subscription, usage and account requirements. The installed coding-agent runtime requires Node.js 22 or later; Git is needed for Local Git operations. See [installation](docs/installation.md) for client and hook compatibility, registration, and the distinction between earlier observations and current release qualification. App and CLI acceptance are separate. General chat is planning-only, not installed Core execution.

Use a recoverable project, check the target and review permissions before authorizing beta changes. Open your version in [Releases](https://github.com/404autumn/spsuwi8/releases) to see what was checked for each desktop app and what remains unverified.

The [release manifest](release-manifest.json) identifies the version, length and SHA-256 of the 21 original planning and workflow files. The matching planning TXT and original-file ZIP preserve these originals and applicable guidance and legal notices. The TXT is a derived presentation, not a second contract or proof that the AI has read every source. The full public source includes the runtime, the Claude Code and Codex Skills, build and package tests; to build from that source, use Node.js 22+ and run `npm ci`, `npm run validate` and `npm run pack:preview`. The built archive is in `dist/`. A local build is not the published artifact unless its bytes are independently matched.

## License and feedback

[MIT license](LICENSE) · [Third-party notices](THIRD_PARTY_NOTICES.md) · [GitHub Issues](https://github.com/404autumn/spsuwi8/issues) · [Private security reports](https://github.com/404autumn/spsuwi8/security/advisories/new) · 404autumn.dev@gmail.com

Feedback is voluntary. Do not include credentials, sensitive information or private project materials in public reports.
