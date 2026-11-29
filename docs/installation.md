# Installation and client support

Use the local archive named `spsuwi8-0.1.0-beta.1.tgz`. Check its SHA-256 against the producer's record. Extract it into a new directory with `tar -xzf spsuwi8-0.1.0-beta.1.tgz`. The extracted `package/` contains the CLI and four Plugin directories. With Node.js 22 or later, run `node package/cli.mjs --version` and `node package/cli.mjs doctor`. Expect the beta version and 21 verified sources. Git is needed for Local Git operations.

| Family | Local installation route | Earlier App evidence | Earlier CLI evidence |
| --- | --- | --- | --- |
| Claude Code | Run `claude plugin marketplace add <absolute-path-to-package>`, then `claude plugin install spsuwi8@spsuwi8-dev-local --scope user`. Reload the Code tab or start a fresh CLI session. | Desktop Code tab loaded the Plugin and performed a bounded file Mission after reload. | Authenticated CLI performed a bounded file Mission. A separate clean profile verified install and removal. |
| Codex | Point a client-owned local marketplace entry at the extracted `codex-plugin` directory. Add that marketplace in Plugins, enable spsuwi8 and reconnect. | Bounded native file Mission and readback on Windows. | Clean-profile registration, source diagnostics and removal. A separate installation performed a file Mission. |
| Cursor | Use the extracted `cursor-plugin` as the Plugin root in a local Cursor marketplace. Enable only the intended copy and inspect the effective hooks. | Bounded file checkpoint and replay refusal on Windows. | Bounded Mission with a separate correction to the output file's final newline. |
| Antigravity | Use `antigravity-plugin` as the workspace Plugin at `.agents/plugins/spsuwi8` in the selected project. Review scope before copying. | Local Skill/MCP and bounded native file effect. | The agy CLI validated a workspace Plugin and returned a bounded Mission. |

These observations are from earlier builds. Exact-beta interactive use, provider-to-agent Handoff and clean install/update/removal across these eight surfaces await qualification. Select the App or CLI that will receive your project. Open the target, invoke the spsuwi8 Skill explicitly, verify the release with the connected source doctor, then grant only the permissions you intend. For updates and removal use the client's native Plugin controls and check the effective registration afterward.
