# Installation and client support

## Choose your development environment

Choose one App or CLI below. A screen-based App is recommended for beginners after setup; the current Codex App and Claude Desktop Code registration instructions still require the provider's CLI in a terminal. If that command is not available, follow the linked provider CLI setup first. These two App surfaces and their CLI counterparts are the formal-release acceptance priorities. Provider OS availability is not spsuwi8 acceptance. Check the provider requirements and the selected release's actual verification status before proceeding; earlier App/CLI observations do not transfer to another version or surface.

| Environment | Provider OS availability | Installation path |
| --- | --- | --- |
| Codex App — desktop, recommended | Windows, macOS, Linux; check [current desktop availability](https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan) | [Terminal registration, then App Plugins](#codex--app-and-cli) |
| Claude Desktop Code — desktop, recommended | Windows, macOS; [Linux beta where available](https://code.claude.com/docs/en/overview) | [Terminal registration, then Code tab](#claude-code--desktop-code-tab-and-cli) |
| Cursor App — desktop | Windows, macOS, Linux ([provider downloads](https://cursor.com/download)) | [Native marketplace; earlier local test route unqualified](#cursor--app-and-cli) |
| Antigravity App — desktop | Windows, macOS, Linux ([provider downloads](https://antigravity.google/download)) | [Workspace Plugin](#google-antigravity--app-and-agy-cli) |
| Codex CLI — terminal | Windows, macOS, Linux; [provider requirements](https://github.com/openai/codex) | [Native marketplace and Plugin commands](#codex--app-and-cli) |
| Claude Code CLI — terminal | Windows, macOS, Linux; [provider requirements](https://code.claude.com/docs/en/overview) | [Native marketplace and Plugin commands](#claude-code--desktop-code-tab-and-cli) |
| Cursor CLI — terminal | Check the installed version and [provider availability](https://cursor.com/download); current CLI OS requirements not independently confirmed | [Native marketplace if available; exact CLI qualification open](#cursor--app-and-cli) |
| Antigravity CLI — terminal | Windows, macOS, Linux; [provider requirements](https://antigravity.google/docs/getting-started?tab=cli) | [Native agy commands](#google-antigravity--app-and-agy-cli) |

## 1. Choose the matching release

Planning in ChatGPT, Claude Chat or Gemini Chat starts with the matching TXT attachment (or the complete original-file bundle if needed), not the installed Plugin. See [Getting started](getting-started.md).

For a coding agent, open [GitHub Releases](https://github.com/404autumn/spsuwi8/releases) and select the exact published prerelease. Download `spsuwi8-<version>.tgz` and `SHA256SUMS.txt` from that same release. Do not substitute a GitHub-generated source archive, a different version or a locally rebuilt file. The public tag and guide must match the chosen package.

Prerequisites: an installed supported client with local Plugin imports allowed, its applicable account/permissions, Node.js 22 or later on the runtime path, and Git for Local Git operations. Check `node --version`, the actual client version and `git --version` if Git is needed. On Windows use the actual terminal and executable provided by the client; confirm PATH/command availability before running commands. Claude Code's guarded command hook requires v2.1.295+; see its section below.

## 2. Verify and extract once

In the download folder, set the filename to the exact downloaded archive (replace the example version if necessary). Compare the entire SHA-256 with the corresponding filename in `SHA256SUMS.txt`. Stop on any mismatch.

Windows PowerShell:

```powershell
$archive = 'spsuwi8-<version>.tgz'
Get-FileHash -Algorithm SHA256 -LiteralPath $archive
```

Linux or macOS shell:

```sh
archive='spsuwi8-<version>.tgz'
if command -v sha256sum >/dev/null 2>&1; then
  sha256sum "$archive"
else
  shasum -a 256 "$archive"
fi
```

After matching the hash, use the following commands from the download folder with the corresponding shell. Use the actual downloaded version in place of `<version>`. They create a new stable version-specific directory in your home folder. If that destination already exists, stop and inspect it; do not merge or overwrite an existing installation. Use an available tar implementation or a compatible archive utility preserving paths.

Windows PowerShell:

```powershell
& {
    $archive = 'spsuwi8-<version>.tgz'
    $dest = Join-Path $HOME 'spsuwi8-<version>'
    Get-Command tar -ErrorAction Stop | Out-Null
    New-Item -ItemType Directory -Path $dest -ErrorAction Stop | Out-Null
    tar -xzf $archive -C $dest
    if ($LASTEXITCODE -ne 0) { throw 'Archive extraction failed' }
    Set-Location -LiteralPath $dest
}
```

macOS or Linux shell:

```sh
archive='spsuwi8-<version>.tgz'
dest="$HOME/spsuwi8-<version>"
mkdir "$dest" && tar -xzf "$archive" -C "$dest" && cd "$dest"
```

The extracted `package/` is the installation root. From its parent directory:

```sh
node package/cli.mjs --version
node package/cli.mjs doctor
node -p "require('node:path').resolve('package')"
```

Expect the matching version, supported Node and 21 verified sources. The final command prints the absolute package folder; use it in the registration commands below. The offline doctor checks the package; it does not attest client registration or project authority. Keep the extracted package at its stable path while any installed Plugin or marketplace references it. Never delete or move an active source folder or replace another client's installation blindly.

## 3. Register in your selected client

Use only one matching registration per selected client/scope. Do not install all four families merely to use one. The folders below are relative to the extracted `package/`. Paths in commands are examples: replace them with verified absolute paths and quote them. Check the client's actual command help or native UI before modifying configuration if the installed version differs.

### Claude Code — Desktop Code tab and CLI

The archive contains a local Marketplace at the package root and the `claude-code-plugin/` directory. Use Claude Code v2.1.295 or later: the bundled protected Local Git command hook depends on [fail-closed hook support](https://code.claude.com/docs/en/hooks#block-the-action-when-a-hook-fails). Do not bypass a hook failure or use an older client for this protected route.

The current route requires the `claude` command in a terminal even when the selected working surface is Desktop Code. Use the existing CLI if available; otherwise follow [Claude Code setup](https://code.claude.com/docs/en/setup) to make it available. The Desktop app including Claude Code does not by itself prove shell command availability or a matching registration profile. Run in the installed Claude Code CLI (not conversational Claude Chat):

```sh
claude --version
claude plugin marketplace add "/absolute/path/to/package"
claude plugin install spsuwi8@spsuwi8-dev-local --scope user
claude plugin list
```

Use the same authorized profile for the Desktop Code tab if that is your selected surface. Confirm the Plugin in its native management UI, reload Code or start a fresh CLI session, then invoke `/spsuwi8`. If Desktop and CLI do not share the effective profile, inspect the selected registration instead of assuming the CLI result carries over. For details see [Claude Code plugins](https://code.claude.com/docs/en/plugins) and [manifest reference](https://code.claude.com/docs/en/plugins-reference).

### Codex — App and CLI

Use `codex-plugin/`, which contains the portable Agent Plugin manifest. The package root includes the generated native Codex marketplace catalog at `.agents/plugins/marketplace.json`. Register that root directly.

The catalog points to the existing packaged Plugin; exact public-candidate registration remains to be qualified. The current App route also starts in a terminal. Use the existing `codex` command if available; otherwise follow the [Codex CLI installation instructions](https://github.com/openai/codex). Register the package root with the actual Codex CLI:

```sh
codex --version
codex plugin marketplace add "/absolute/path/to/package"
codex plugin marketplace list
```

In the App, restart/reconnect as needed, open Plugins, select the local marketplace and install/enable spsuwi8. In a CLI that exposes the tested Plugin commands, run the following after registering the marketplace (substitute the actual marketplace name if different):

```sh
codex plugin list --available --json
codex plugin add spsuwi8@spsuwi8-local --json
codex plugin list --json
```

The earlier CLI canary used 0.167.0; if the commands are absent, use the client's supported native management or report the limitation. Do not edit a provider cache or create a second runtime registration. See [Codex marketplace and portable Plugin documentation](https://developers.openai.com/plugins/build/plugins).

### Cursor — App and CLI

Use the complete `cursor-plugin/` with `.cursor-plugin/plugin.json`, bundled hook and MCP configuration. Earlier App/CLI evidence used Cursor-native local marketplace registration. Use the native marketplace management of your installed version, selecting the matching Plugin root and one registration; a marketplace catalog, if needed, uses `.cursor-plugin/marketplace.json` and points to the Plugin directory.

An earlier Cursor-documented App local-directory test/import route was: copy the complete Plugin into `~/.cursor/plugins/local/spsuwi8/` (resolve the actual home path on Windows), with `.cursor-plugin/plugin.json` inside that folder; reload the App. App rendering and live operation through this alternative are not yet qualified on beta.2. The former Cursor plugin/reference and CLI documentation URLs redirected to another provider's documentation when checked on 2026-12-02; a current equivalent Cursor-specific reference was not established. Treat the local-directory instructions as historical, not a currently qualified installation route. In a Windows beta.2 candidate check, the local-directory route did not expose the Plugin MCP to Cursor CLI. Do not use this directory route as an established CLI installation method or assume App discovery transfers to CLI. Prefer the native marketplace route where supported; exact beta.2 CLI qualification remains open. Keep only one effective same-name registration and do not use an unverified CLI installation flag or manually register a duplicate MCP. In the actual selected surface inspect Skill/MCP availability and the effective hook; if discovery is missing, stop before Mission execution and report the client version, selected profile and registration path. Check the actual installed client's native controls and [provider download page](https://cursor.com/download).

### Google Antigravity — App and agy CLI

Use `antigravity-plugin/`. For workspace use in the App, copy the complete Plugin to the selected project's `.agents/plugins/spsuwi8/` (manifest directly inside that folder), after reviewing the intended project changes and scope. Reload/reopen the workspace if needed and inspect the effective Plugin. Do not make a duplicate user-level registration.

For the CLI local install route verified by earlier canaries, use:

```sh
agy --version
agy plugin validate "/absolute/path/to/package/antigravity-plugin"
agy plugin install "/absolute/path/to/package/antigravity-plugin"
agy plugin list --json
```

This can install into the client's global configuration; choose that scope only if intended. Check enabled state, actual installation path, version, Skill and MCP names. Use a fresh session. Antigravity does not provide spsuwi8's guarded protected Git hook route. See [Antigravity Plugins](https://antigravity.google/docs/plugins?tab=cli) and [build/validation reference](https://antigravity.google/docs/build-plugins).

## 4. Confirm actual readiness and first use

Open the **intended project**, not the installation folder. Discover the spsuwi8 Skill in that client and invoke it explicitly. Ask the assistant to report the effective Plugin version, selected project and connected spsuwi8 source doctor result without changing files. Check that the actual client-launched MCP returns the matching source release identity and verifies 21 authored sources (and applicable Skill identity), not merely the offline result. A missing Skill, stale identity, unavailable tool or wrong target is not ready; follow [Troubleshooting](troubleshooting.md).

Once ready, follow [Getting started](getting-started.md#start-directly-in-a-coding-agent) for a new project, continuation or Handoff. Native authorization is separate from installation, and a real bounded Mission requires actual effect/readback.

## 5. Update and remove

Download and verify the new version in a different stable directory. Inspect the actual registered source and scope before using the client's native update or removal controls. Keep the intended identifier and one effective copy; if an old local marketplace points to the old versioned folder, update/re-register that source using the client's supported controls rather than overwriting files or adding an unrelated duplicate. Reconnect and repeat live version/source discovery. Keep old source until no registration references it.

- Claude Code: use native `claude plugin marketplace update spsuwi8-dev-local` and `claude plugin update spsuwi8@spsuwi8-dev-local --scope user` for the existing source; use the native uninstall and marketplace remove controls for the selected ID/scope. If switching folders, inspect and change the marketplace source first.
- Codex: use Plugins management and the selected marketplace's native refresh/removal (CLI `codex plugin marketplace upgrade` or `remove` with the actual marketplace name where supported). Confirm the Plugin is disabled/uninstalled before removing a source.
- Cursor: use the actual native Plugin/marketplace management. If deliberately using local import, close/reload the client and remove or replace only the verified local Plugin directory, not project files or other Plugins; confirm no duplicate marketplace copy remains.
- Antigravity: update through the native local install/management route, or replace the exact workspace Plugin after review. For the verified global CLI registration, `agy plugin disable spsuwi8` or `agy plugin uninstall spsuwi8` applies to that installed Plugin; for workspace-only copies remove only that reviewed workspace directory after disabling/closing its use.

Check effective registration and live source identity afterward. No product-owned `spsuwi8 setup`, `update` or `uninstall` command and no public spsuwi8 marketplace listing is offered by this beta. The exact update/removal behavior depends on the client and scope; full public-candidate lifecycle qualification is still in progress.

## 6. Verification status

| Client | Earlier App observations | Earlier CLI observations |
| --- | --- | --- |
| Claude Code | Desktop Code bounded file Mission after reload | Authenticated bounded file Mission; separate clean install/removal |
| Codex | Windows App bounded native file Mission/readback | Clean-profile registration, source diagnostics/removal; separate file Mission |
| Cursor | Windows bounded native checkpoint and replay refusal | Bounded file Mission required a final-newline correction |
| Antigravity | Local Skill/MCP and bounded native file effect | Validated workspace Plugin and bounded Mission |

Earlier observations do not establish the exact public candidate on every surface. See the selected [Release](https://github.com/404autumn/spsuwi8/releases) for current artifact evidence, known limitations and beta qualification scope. Provider-specific versions, account, OS, local import policy and native permissions may affect availability; do not treat another surface's result as yours.
