# Installation and client support

## Choose your development environment

Choose one of the two supported development environments: **Codex App** or **Claude Desktop Code** (the Code tab of the Claude desktop app). Their command-line tools, Codex CLI and Claude Code CLI, are used to register, update, remove and diagnose the Plugin; the current desktop registration still runs that CLI in a terminal. If the command is not available, follow the linked provider CLI setup first. Provider OS availability is not spsuwi8 acceptance. Check the provider requirements and the selected release's actual verification status before proceeding; earlier observations do not transfer to another version or surface.

**Support scope from beta.5:** releases up to beta.4 also included Cursor and Google Antigravity Plugins. From beta.5 a release contains only the Codex and Claude Code Plugins. Earlier releases stay available unchanged but receive no further Cursor or Antigravity fixes or validation. To move, remove the old Plugin with that client's own controls, then install this release in Codex App or Claude Desktop Code with the Quick install below. Your own project can still use any tools you choose.

| Environment | Provider OS availability | Installation path |
| --- | --- | --- |
| Codex App — desktop, recommended | Windows, macOS, Linux; check [current desktop availability](https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan) | [Terminal registration, then App Plugins](#codex--app-and-cli) |
| Claude Desktop Code — desktop, recommended | Windows, macOS; [Linux beta where available](https://code.claude.com/docs/en/overview) | [Terminal registration, then Code tab](#claude-code--desktop-code-tab-and-cli) |
| Codex CLI — terminal, management tool | Windows, macOS, Linux; [provider requirements](https://github.com/openai/codex) | [Native marketplace and Plugin commands](#codex--app-and-cli) |
| Claude Code CLI — terminal, management tool | Windows, macOS, Linux; [provider requirements](https://code.claude.com/docs/en/overview) | [Native marketplace and Plugin commands](#claude-code--desktop-code-tab-and-cli) |

## Quick install for Codex App or Claude Desktop Code

For a fresh installation or requested update, start from the [official homepage](https://404autumn.github.io/spsuwi8/) or its agent installation entry for the newest actually published release, including prereleases. The commands below belong to this guide's exact release; do not use an older saved guide to install the latest package. Earlier release guides are for matching recovery or explicitly agreed compatibility needs.

This is the recommended first installation for the two officially supported desktop surfaces. One command block downloads this exact release, verifies it, extracts it once and registers it with the selected client. Sections 1–3 below are the same procedure step by step, for recovery or other clients.

**Before you start.** Use a normal (not administrator) terminal. Choose the block for your operating system and set the client on its first line. It checks the prerequisites and existing registrations. Manual version checks are optional unless it reports a problem.

- Node.js 22 or later and `tar` (built into Windows 10/11 and macOS; the Windows block uses the built-in one).
- The selected provider's own command, because neither desktop app adds an spsuwi8-usable command to your terminal:
  - **Codex App:** the `codex` CLI. The Codex App's bundled executable is not runnable from a terminal on Windows, so install the official [Codex CLI](https://github.com/openai/codex) separately if `codex --version` fails. The App and the CLI share your Codex plugin configuration.
  - **Claude Desktop Code tab:** the `claude` CLI, version 2.1.295 or later. Desktop's own Claude Code is not added to your terminal; install it with the official [Claude Code setup](https://code.claude.com/docs/en/setup) if `claude --version` fails. The Desktop Code tab's local sessions and the CLI share the same user-scope plugins.
- The block never installs software, signs in, uses administrator rights or removes an existing registration. If something is missing it names it and stops.

**Adding the other app on the same computer?** If the first app already uses the verified `package/` folder from this exact release, keep it in place. Follow [Register in your selected client](#3-register-in-your-selected-client) for the second app, starting with its existing registrations and using the same absolute package path. An unknown or partially extracted folder needs inspection before reuse.

**What it does, in order.** It stops at the first problem:

1. Check the selected client, Node.js, `tar` and (for Claude) the client version.
2. Stop if `~/spsuwi8-0.1.0-beta.6` already exists, or if this client already has a `spsuwi8` marketplace, a `spsuwi8@…` Plugin or the beta.4 names `spsuwi8-dev-local` / `spsuwi8-local`. Claude Code's `marketplace add` would silently repoint an existing same-named marketplace, so this check runs before anything is added. To reuse, update or migrate, use [Update and remove](#5-update-and-remove).
3. Download `spsuwi8-0.1.0-beta.6.tgz` and `SHA256SUMS.txt` from this version's GitHub Release, require exactly one well-formed checksum line for that archive and compare the full SHA-256. A mismatch stops before extraction.
4. Extract once into the new `~/spsuwi8-0.1.0-beta.6` folder, run the offline `doctor` (matching version, verified integrity, 21 sources) and confirm the package's marketplace is named `spsuwi8`.
5. Register that exact folder with the client's own commands, install `spsuwi8@spsuwi8` at user scope and read back exactly one enabled spsuwi8 Plugin from that folder.

Keep the extracted folder: the client keeps using it. A stop after extraction leaves the folder for you to inspect; delete it only after confirming no registration uses it.

Windows PowerShell (set `$client` on the first line to `'codex'` or `'claude'`, then paste the whole block):

```powershell
& { $client = 'codex'
  $version = '0.1.0-beta.6'
  $base = "https://github.com/404autumn/spsuwi8/releases/download/v$version"
  $ErrorActionPreference = 'Stop'; $ProgressPreference = 'SilentlyContinue'
  [Net.ServicePointManager]::SecurityProtocol = [Net.ServicePointManager]::SecurityProtocol -bor [Net.SecurityProtocolType]::Tls12
  function Stop-Install([string]$why) { throw "spsuwi8 install stopped: $why" }
  function Read-Json([string[]]$text) { @(($text | Out-String) | ConvertFrom-Json | ForEach-Object { $_ }) }
  $archive = "spsuwi8-$version.tgz"; $dest = Join-Path $HOME "spsuwi8-$version"
  Write-Host "spsuwi8 $version for $client -> $dest (user scope)"
  if ($client -ne 'codex' -and $client -ne 'claude') { Stop-Install "set `$client to 'codex' or 'claude'" }
  $tar = Join-Path $env:SystemRoot 'System32\tar.exe'
  if (-not (Test-Path -LiteralPath $tar)) { Stop-Install "Windows tar was not found at $tar" }
  foreach ($c in @('node', $client)) {
    if (-not (Get-Command $c -ErrorAction SilentlyContinue)) { Stop-Install "required command '$c' was not found; install it from its official source and open a new terminal" }
  }
  $nodeMajor = [int](node -p "process.versions.node.split('.')[0]")
  if ($nodeMajor -lt 22) { Stop-Install "Node.js 22 or later is required (found $nodeMajor)" }
  if (Test-Path -LiteralPath $dest) { Stop-Install "$dest already exists; inspect it (see Update and remove). Nothing was changed" }
  if ($client -eq 'claude') {
    $cv = [version](@(claude --version)[0] -replace '^(\d+\.\d+\.\d+).*$', '$1')
    if ($cv -lt [version]'2.1.295') { Stop-Install "Claude Code 2.1.295 or later is required (found $cv)" }
    $markets = Read-Json (claude plugin marketplace list --json); if ($LASTEXITCODE -ne 0) { Stop-Install 'could not read Claude marketplaces' }
    $plugins = Read-Json (claude plugin list --json); if ($LASTEXITCODE -ne 0) { Stop-Install 'could not read Claude plugins' }
    $found = @($markets | Where-Object { $_.name -in @('spsuwi8', 'spsuwi8-dev-local') } | ForEach-Object { "marketplace $($_.name) -> $($_.path)" }) +
      @($plugins | Where-Object { $_.id -like 'spsuwi8@*' } | ForEach-Object { "plugin $($_.id) ($($_.scope))" })
  } else {
    $markets = @((Read-Json (codex plugin marketplace list --json)).marketplaces); if ($LASTEXITCODE -ne 0) { Stop-Install 'could not read Codex marketplaces' }
    $plugins = @((Read-Json (codex plugin list --json)).installed); if ($LASTEXITCODE -ne 0) { Stop-Install 'could not read Codex plugins' }
    $found = @($markets | Where-Object { $_.name -in @('spsuwi8', 'spsuwi8-local') } | ForEach-Object { "marketplace $($_.name) -> $($_.root)" }) +
      @($plugins | Where-Object { $_.name -eq 'spsuwi8' } | ForEach-Object { "plugin $($_.pluginId)" })
  }
  if ($found.Count -gt 0) { Stop-Install ("existing spsuwi8 registration found; reuse, update or migrate it instead (see Update and remove). Nothing was changed:`n  " + ($found -join "`n  ")) }
  $work = Join-Path ([IO.Path]::GetTempPath()) ('spsuwi8-' + [guid]::NewGuid().ToString('N'))
  New-Item -ItemType Directory -Path $work | Out-Null
  $tgz = Join-Path $work $archive; $sums = Join-Path $work 'SHA256SUMS.txt'
  Invoke-WebRequest -UseBasicParsing -Uri "$base/$archive" -OutFile $tgz
  Invoke-WebRequest -UseBasicParsing -Uri "$base/SHA256SUMS.txt" -OutFile $sums
  $entries = @(Get-Content -LiteralPath $sums | Where-Object { $_ -match ('^[0-9a-fA-F]{64} [ *]' + [regex]::Escape($archive) + '$') })
  if ($entries.Count -ne 1) { Stop-Install "SHA256SUMS.txt must contain exactly one well-formed line for $archive" }
  $actual = (Get-FileHash -Algorithm SHA256 -LiteralPath $tgz).Hash
  if ($actual -ne $entries[0].Substring(0, 64)) { Stop-Install "SHA-256 mismatch for $archive; nothing was extracted" }
  New-Item -ItemType Directory -Path $dest | Out-Null
  & $tar -xzf $tgz -C $dest
  if ($LASTEXITCODE -ne 0) { Stop-Install "extraction failed; inspect $dest before deleting or retrying" }
  $pkg = Join-Path $dest 'package'
  if (-not (Test-Path -LiteralPath (Join-Path $pkg 'cli.mjs'))) { Stop-Install "extracted package is incomplete: $pkg" }
  $pkg = (Resolve-Path -LiteralPath $pkg).ProviderPath
  $doctorText = node (Join-Path $pkg 'cli.mjs') doctor
  if ($LASTEXITCODE -ne 0) { Stop-Install 'package doctor failed' }
  $doctor = ($doctorText | Out-String) | ConvertFrom-Json
  if ($doctor.packageVersion -ne $version -or $doctor.sourceIntegrity -ne 'verified' -or $doctor.verifiedSourceFiles -ne 21) { Stop-Install 'package doctor did not verify this version and 21 sources' }
  $catalogFile = if ($client -eq 'claude') { '.claude-plugin\marketplace.json' } else { '.agents\plugins\marketplace.json' }
  $catalog = Get-Content -Raw -LiteralPath (Join-Path $pkg $catalogFile) | ConvertFrom-Json
  if ($catalog.name -ne 'spsuwi8') { Stop-Install "this release uses marketplace '$($catalog.name)'; follow that release's own installation guide" }
  if ($client -eq 'claude') {
    claude plugin marketplace add $pkg; if ($LASTEXITCODE -ne 0) { Stop-Install 'claude plugin marketplace add failed' }
    claude plugin install spsuwi8@spsuwi8 --scope user; if ($LASTEXITCODE -ne 0) { Stop-Install 'claude plugin install failed' }
    $rows = @(Read-Json (claude plugin list --json) | Where-Object { $_.id -like 'spsuwi8@*' })
    $source = @(Read-Json (claude plugin marketplace list --json) | Where-Object { $_.name -eq 'spsuwi8' } | ForEach-Object { $_.path })
    $ok = $rows.Count -eq 1 -and $rows[0].id -eq 'spsuwi8@spsuwi8' -and $rows[0].enabled -and $rows[0].version -eq $version
  } else {
    codex plugin marketplace add $pkg; if ($LASTEXITCODE -ne 0) { Stop-Install 'codex plugin marketplace add failed' }
    codex plugin add spsuwi8@spsuwi8 --json | Out-Null; if ($LASTEXITCODE -ne 0) { Stop-Install 'codex plugin add failed' }
    $rows = @((Read-Json (codex plugin list --json)).installed | Where-Object { $_.name -eq 'spsuwi8' })
    $source = @((Read-Json (codex plugin marketplace list --json)).marketplaces | Where-Object { $_.name -eq 'spsuwi8' } | ForEach-Object { $_.root -replace '^\\\\\?\\', '' })
    $ok = $rows.Count -eq 1 -and $rows[0].pluginId -eq 'spsuwi8@spsuwi8' -and $rows[0].enabled -and $rows[0].version -eq $version
  }
  if (-not $ok -or $source.Count -ne 1 -or $source[0] -ne $pkg) { Stop-Install "registration readback did not show exactly one enabled spsuwi8@spsuwi8 from $pkg; inspect it in the client" }
  Remove-Item -LiteralPath $work -Recurse
  Write-Host "Installed spsuwi8@spsuwi8 $version for $client from $pkg"
  Write-Host "Release $($doctor.releaseId); offline doctor verified 21 sources. Next: restart the desktop app and follow 'First use'." }
```

macOS or Linux shell (bash or zsh; set `client=` on the first line to `codex` or `claude`):

```sh
( client=codex
version='0.1.0-beta.6'
base="https://github.com/404autumn/spsuwi8/releases/download/v$version"
set -eu
stop() { printf 'spsuwi8 install stopped: %s\n' "$*" >&2; exit 1; }
archive="spsuwi8-$version.tgz"; dest="$HOME/spsuwi8-$version"
echo "spsuwi8 $version for $client -> $dest (user scope)"
case "$client" in codex|claude) ;; *) stop "set client to codex or claude" ;; esac
for c in node tar curl "$client"; do command -v "$c" >/dev/null 2>&1 || stop "required command '$c' was not found; install it from its official source"; done
if command -v sha256sum >/dev/null 2>&1; then sha() { sha256sum "$1" | cut -d ' ' -f 1; }
elif command -v shasum >/dev/null 2>&1; then sha() { shasum -a 256 "$1" | cut -d ' ' -f 1; }
else stop "sha256sum or shasum is required"; fi
[ "$(node -p 'process.versions.node.split(".")[0]')" -ge 22 ] || stop "Node.js 22 or later is required"
[ ! -e "$dest" ] || stop "$dest already exists; inspect it (see Update and remove). Nothing was changed"
work=$(mktemp -d)
if [ "$client" = claude ]; then
  claude --version | node -e 'const v=require("fs").readFileSync(0,"utf8").match(/(\d+)\.(\d+)\.(\d+)/).slice(1).map(Number); process.exit((v[0]-2||v[1]-1||v[2]-295) >= 0 ? 0 : 1)' || stop "Claude Code 2.1.295 or later is required"
  claude plugin marketplace list --json > "$work/m.json" || stop "could not read Claude marketplaces"
  claude plugin list --json > "$work/p.json" || stop "could not read Claude plugins"
else
  codex plugin marketplace list --json > "$work/m.json" || stop "could not read Codex marketplaces"
  codex plugin list --json > "$work/p.json" || stop "could not read Codex plugins"
fi
node -e 'const fs=require("fs"), [m,p,c]=process.argv.slice(1), M=JSON.parse(fs.readFileSync(m,"utf8")), P=JSON.parse(fs.readFileSync(p,"utf8"));
const found = c==="claude"
  ? [...M.filter(x=>["spsuwi8","spsuwi8-dev-local"].includes(x.name)).map(x=>"marketplace "+x.name+" -> "+x.path), ...P.filter(x=>/^spsuwi8@/.test(x.id)).map(x=>"plugin "+x.id+" ("+x.scope+")")]
  : [...M.marketplaces.filter(x=>["spsuwi8","spsuwi8-local"].includes(x.name)).map(x=>"marketplace "+x.name+" -> "+x.root), ...P.installed.filter(x=>x.name==="spsuwi8").map(x=>"plugin "+x.pluginId)];
if (found.length) { console.error("  "+found.join("\n  ")); process.exit(1); }' "$work/m.json" "$work/p.json" "$client" || stop "existing spsuwi8 registration found (above); reuse, update or migrate it instead (see Update and remove). Nothing was changed"
curl -fsSL -o "$work/$archive" "$base/$archive" || stop "download failed: $archive"
curl -fsSL -o "$work/SHA256SUMS.txt" "$base/SHA256SUMS.txt" || stop "download failed: SHA256SUMS.txt"
expected=$(node -e 'const [f,a]=process.argv.slice(1); const esc=a.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"); const l=require("fs").readFileSync(f,"utf8").split(/\r?\n/).filter(x=>new RegExp("^[0-9a-fA-F]{64} [ *]"+esc+"$").test(x)); if (l.length!==1) process.exit(1); console.log(l[0].slice(0,64).toLowerCase())' "$work/SHA256SUMS.txt" "$archive") || stop "SHA256SUMS.txt must contain exactly one well-formed line for $archive"
[ "$(sha "$work/$archive" | tr 'A-F' 'a-f')" = "$expected" ] || stop "SHA-256 mismatch for $archive; nothing was extracted"
mkdir "$dest"
tar -xzf "$work/$archive" -C "$dest" || stop "extraction failed; inspect $dest before deleting or retrying"
[ -f "$dest/package/cli.mjs" ] || stop "extracted package is incomplete: $dest/package"
pkg=$(node -p 'require("fs").realpathSync(process.argv[1])' "$dest/package")
node "$pkg/cli.mjs" doctor > "$work/doctor.json" || stop "package doctor failed"
node -e 'const fs=require("fs"), [d,v,pkg,c]=process.argv.slice(1), D=JSON.parse(fs.readFileSync(d,"utf8"));
const cat=JSON.parse(fs.readFileSync(require("path").join(pkg, c==="claude" ? ".claude-plugin/marketplace.json" : ".agents/plugins/marketplace.json"),"utf8"));
if (D.packageVersion!==v || D.sourceIntegrity!=="verified" || D.verifiedSourceFiles!==21) { console.error("package doctor did not verify this version and 21 sources"); process.exit(1); }
if (cat.name!=="spsuwi8") { console.error("this release uses marketplace "+cat.name+"; follow the installation guide of that release"); process.exit(1); }' "$work/doctor.json" "$version" "$pkg" "$client" || stop "package check failed (above)"
if [ "$client" = claude ]; then
  claude plugin marketplace add "$pkg" || stop "claude plugin marketplace add failed"
  claude plugin install spsuwi8@spsuwi8 --scope user || stop "claude plugin install failed"
  claude plugin marketplace list --json > "$work/m.json"; claude plugin list --json > "$work/p.json"
else
  codex plugin marketplace add "$pkg" || stop "codex plugin marketplace add failed"
  codex plugin add spsuwi8@spsuwi8 --json > /dev/null || stop "codex plugin add failed"
  codex plugin marketplace list --json > "$work/m.json"; codex plugin list --json > "$work/p.json"
fi
node -e 'const fs=require("fs"), path=require("path"), [m,p,c,v,pkg]=process.argv.slice(1), M=JSON.parse(fs.readFileSync(m,"utf8")), P=JSON.parse(fs.readFileSync(p,"utf8"));
const same=a=>{ const n=x=>path.resolve(String(x).replace(/^\\\\\?\\/,"")); return process.platform==="win32" ? n(a).toLowerCase()===n(pkg).toLowerCase() : n(a)===n(pkg); };
const rows = c==="claude" ? P.filter(x=>/^spsuwi8@/.test(x.id)).map(x=>({id:x.id,enabled:x.enabled,version:x.version})) : P.installed.filter(x=>x.name==="spsuwi8").map(x=>({id:x.pluginId,enabled:x.enabled,version:x.version}));
const src = c==="claude" ? M.filter(x=>x.name==="spsuwi8").map(x=>x.path) : M.marketplaces.filter(x=>x.name==="spsuwi8").map(x=>x.root);
process.exit(rows.length===1 && rows[0].id==="spsuwi8@spsuwi8" && rows[0].enabled && rows[0].version===v && src.length===1 && same(src[0]) ? 0 : 1)' "$work/m.json" "$work/p.json" "$client" "$version" "$pkg" || stop "registration readback did not show exactly one enabled spsuwi8@spsuwi8 from $pkg; inspect it in the client"
echo "Installed spsuwi8@spsuwi8 $version for $client from $pkg"
echo "Release $(node -p 'JSON.parse(require("fs").readFileSync(process.argv[1],"utf8")).releaseId' "$work/doctor.json"); offline doctor verified 21 sources. Next: restart the desktop app and follow First use."
rm -rf "$work" )
```

### First use

Check the installed plugin in your desktop app:

1. Fully quit and reopen the app: Codex App (the ChatGPT desktop app's Codex) or Claude Desktop. Use the Code tab's local session in Claude Desktop, not conversational Chat or a cloud session.
2. Confirm spsuwi8 appears once, enabled: Codex App **Plugins**; Claude Desktop Code tab **+ → Plugins** (or Manage plugins).
3. Open the project folder you want to work on (a new empty folder is fine), not the `spsuwi8-0.1.0-beta.6` installation folder.
4. Invoke the Skill with `$spsuwi8` in a new Codex conversation or `/spsuwi8:spsuwi8` in a new Claude Code session. Ask once: “Without changing files, report the plugin version and source checks from the connected `source_doctor`, then identify the open folder from the app workspace.”
5. Look for the matching version, release identity and 21 verified sources in the tool response. Confirm the current workspace path matches your project. The client decides permission for each requested effect, and only actual execution and readback establish a Mission result. Reuse a current diagnostic for menus and subsequent work.
6. Then describe what you want to build in plain language, for example: "간단한 가계부 웹앱을 만들고 싶어. 내가 원하는 사용 방법부터 함께 확인해줘." See [Getting started](getting-started.md#start-directly-in-a-coding-agent).

If a step fails, stop and see [Troubleshooting](troubleshooting.md); do not install a second copy.

**Ask an AI to help with installation.** You can give this request to a coding assistant that can run commands on your computer, or to a chat assistant that will guide you step by step:

> Help me install spsuwi8 version 0.1.0-beta.6 for [Codex App / Claude Desktop Code tab] on [Windows / macOS / Linux]. Read the "Quick install" section of https://github.com/404autumn/spsuwi8/blob/v0.1.0-beta.6/docs/installation.md and use its command block for my shell unchanged, apart from setting the client on its first line. Before running it, explain what it will check, download and register. Do not skip its checksum or existing-registration checks, install other software, use administrator rights, or remove or overwrite an existing registration without asking me. If it stops, explain the message and the guide's next step. If you cannot run commands on my computer, tell me exactly what to run and what to check instead. Afterwards, help me complete "First use" and report the actual results.

If you are new to these tools, ask the AI you already use to help check and install Node.js 22 or later, the CLI for your selected development app (Claude Code 2.1.295 or later), and, if you choose local change history and recovery, Git. An ordinary folder needs no Git. Use official sources for the selected operating system and ask the AI to explain how to open your terminal (PowerShell on Windows), what to enter, and how to verify the result. If the AI cannot access your computer, follow its guidance yourself; require an explanation and permission before any actual installation. See [Git downloads](https://git-scm.com/downloads).

## 1. Choose the matching release

New planning in ChatGPT, Claude Chat or Gemini Chat starts with the latest published TXT attachment (or the complete original-file bundle if needed), not the installed Plugin. See [Getting started](getting-started.md).

For a new coding-agent installation, the official homepage supplies the newest published release's direct downloads; confirm that release from the [official Releases list](https://github.com/404autumn/spsuwi8/releases), including prereleases, when currentness is in doubt. Do not use the latest-stable shortcut alone or require a routine version choice. Download `spsuwi8-0.1.0-beta.6.tgz` and `SHA256SUMS.txt` from the exact release described by its matching guide. For an explicitly needed historical release, use its own guide and assets. Do not substitute a GitHub-generated source archive, a different version or a locally rebuilt file. The public tag and guide must match the chosen package.

Prerequisites: an installed supported client with local Plugin imports allowed, its applicable account/permissions, Node.js 22 or later on the runtime path, and Git for Local Git operations. For manual setup or troubleshooting, check `node --version`, the selected CLI version and, only for Local Git, `git --version`. On Windows use the actual terminal and executable provided by the client; confirm PATH/command availability before running commands. Claude Code's guarded command hook requires v2.1.295+; see its section below.

## 2. Verify and extract once

In the download folder, set the filename to the exact downloaded archive (replace the example version if necessary). Compare the entire SHA-256 with the corresponding filename in `SHA256SUMS.txt`. Stop on any mismatch.

Windows PowerShell:

```powershell
$archive = 'spsuwi8-0.1.0-beta.6.tgz'
Get-FileHash -Algorithm SHA256 -LiteralPath $archive
```

Linux or macOS shell:

```sh
archive='spsuwi8-0.1.0-beta.6.tgz'
if command -v sha256sum >/dev/null 2>&1; then
  sha256sum "$archive"
else
  shasum -a 256 "$archive"
fi
```

After matching the hash, use the following commands from the download folder with the corresponding shell. Use the actual downloaded version in place of `0.1.0-beta.6`. They create a new stable version-specific directory in your home folder. If that destination already exists, stop and inspect it; do not merge or overwrite an existing installation. Use an available tar implementation or a compatible archive utility preserving paths.

Windows PowerShell:

```powershell
& {
    $archive = 'spsuwi8-0.1.0-beta.6.tgz'
    $dest = Join-Path $HOME 'spsuwi8-0.1.0-beta.6'
    Get-Command tar -ErrorAction Stop | Out-Null
    New-Item -ItemType Directory -Path $dest -ErrorAction Stop | Out-Null
    tar -xzf $archive -C $dest
    if ($LASTEXITCODE -ne 0) { throw 'Archive extraction failed' }
    Set-Location -LiteralPath $dest
}
```

macOS or Linux shell:

```sh
archive='spsuwi8-0.1.0-beta.6.tgz'
dest="$HOME/spsuwi8-0.1.0-beta.6"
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

**Before manual registration, inspect existing registrations.** For Claude, use `claude plugin marketplace list --json` and `claude plugin list --json`; for Codex, use `codex plugin marketplace list --json` and `codex plugin list --json`. Stop before `marketplace add` if a `spsuwi8` marketplace, a `spsuwi8@…` Plugin, either older marketplace name `spsuwi8-local` / `spsuwi8-dev-local`, or an unresolved lookup failure is present. If the results are unclear, do not proceed. Claude can repoint a same-named marketplace even when it belongs to another source. Follow [Update and remove](#5-update-and-remove) to inspect the actual source and scope and reuse, update or migrate only the confirmed registration; never delete unrelated registrations or project files.

Use only one matching registration per selected client/scope. Do not install both Plugins merely to use one. The folders below are relative to the extracted `package/`. Paths in commands are examples: replace them with verified absolute paths and quote them. Check the client's actual command help or native UI before modifying configuration if the installed version differs.

### Claude Code — Desktop Code tab and CLI

The archive contains a local Marketplace at the package root and the `claude-code-plugin/` directory. Use Claude Code v2.1.295 or later: the bundled protected Local Git command hook depends on [fail-closed hook support](https://code.claude.com/docs/en/hooks#block-the-action-when-a-hook-fails). Do not bypass a hook failure or use an older client for this protected route.

The current route requires the `claude` command in a terminal even when the selected working surface is Desktop Code. Use the existing CLI if available; otherwise follow [Claude Code setup](https://code.claude.com/docs/en/setup) to make it available. The Desktop app including Claude Code does not by itself prove shell command availability or a matching registration profile. Run in the installed Claude Code CLI (not conversational Claude Chat):

```sh
claude --version
claude plugin marketplace add "/absolute/path/to/package"
claude plugin install spsuwi8@spsuwi8 --scope user
claude plugin list
```

Use the same authorized profile for the Desktop Code tab if that is your selected surface. Confirm the Plugin in its native management UI, reload Code or start a fresh CLI session, then invoke the Plugin Skill `/spsuwi8:spsuwi8`. If Desktop and CLI do not share the effective profile, inspect the selected registration instead of assuming the CLI result carries over. For details see [Claude Code plugins](https://code.claude.com/docs/en/plugins) and [manifest reference](https://code.claude.com/docs/en/plugins-reference).

### Codex — App and CLI

Use `codex-plugin/`, which contains the portable Agent Plugin manifest. The package root includes the generated native Codex marketplace catalog at `.agents/plugins/marketplace.json`. Register that root directly.

The catalog points to the existing packaged Plugin; see the selected release notes for its registration evidence. The current App route also starts in a terminal. Use the existing `codex` command if available; otherwise follow the [Codex CLI installation instructions](https://github.com/openai/codex). Register the package root with the actual Codex CLI:

```sh
codex --version
codex plugin marketplace add "/absolute/path/to/package"
codex plugin marketplace list
```

In the App, restart/reconnect as needed, open Plugins, select the local marketplace and install/enable spsuwi8. In a CLI that exposes the tested Plugin commands, run the following after registering the marketplace (substitute the actual marketplace name if different):

```sh
codex plugin list --available --json
codex plugin add spsuwi8@spsuwi8 --json
codex plugin list --json
```

The earlier CLI canary used 0.167.0; if the commands are absent, use the client's supported native management or report the limitation. Do not edit a provider cache or create a second runtime registration. See [Codex marketplace and portable Plugin documentation](https://developers.openai.com/plugins/build/plugins).

## 4. Confirm actual readiness and first use

Use the quick guide’s [first-use steps](#first-use) after manual registration too. If the Skill is missing, the connected tool is unavailable, its release or Skill identity is stale, or the workspace is wrong, follow [Troubleshooting](troubleshooting.md).

Once ready, follow [Getting started](getting-started.md#start-directly-in-a-coding-agent) for a new project, continuation or Handoff. Native authorization is separate from installation, and a real bounded Mission requires actual effect/readback.

## 5. Update and remove

Download and verify the new version in a different stable directory. Inspect the actual registered source and scope before using the client's native update or removal controls. Keep one effective copy and reuse the same identifier when it is unchanged. If a local marketplace points to an old versioned folder, update/re-register that source using the client's supported controls rather than overwriting files or adding an unrelated duplicate. Reconnect and repeat live version/source discovery. Keep old source until no registration references it.

**Marketplace name migration (from beta.4 or earlier):** Claude Code previously used `spsuwi8-dev-local` (`spsuwi8@spsuwi8-dev-local`); Codex previously used `spsuwi8-local` (`spsuwi8@spsuwi8-local`). Both now use marketplace `spsuwi8` and Plugin ID `spsuwi8@spsuwi8`. This is an identifier change, not an in-place version update. Inspect the actual old source, installed Plugin and scope first, and list the registered marketplaces. If `spsuwi8` is already registered to an unrelated source, stop and inspect it before adding anything: Claude Code's `marketplace add` repoints an existing same-named marketplace to the new folder, while Codex refuses the add. Using the selected client's native controls, uninstall the confirmed old spsuwi8 registration and remove its old marketplace only when no other installed Plugin needs it. Then register the new verified package root and install the new ID in the intended scope. Confirm one effective spsuwi8 Plugin/Skill/MCP after reload and verify the matching live source identity. Do not edit provider caches or delete project files. Retain the old extracted package while any registration still references it.

- Claude Code: use native `claude plugin marketplace update spsuwi8` and `claude plugin update spsuwi8@spsuwi8 --scope user` for the existing source; use the native uninstall and marketplace remove controls for the selected ID/scope. If switching folders, inspect and change the marketplace source first.
- Codex: use Plugins management and the selected marketplace's native refresh/removal (CLI `codex plugin marketplace upgrade` or `remove` with the actual marketplace name where supported). Confirm the Plugin is disabled/uninstalled before removing a source.

Check effective registration and live source identity afterward. No product-owned `spsuwi8 setup`, `update` or `uninstall` command and no public spsuwi8 marketplace listing is offered by this beta. The exact update/removal behavior depends on the client and scope; full public-candidate lifecycle qualification is still in progress.

## 6. Verification status

| Client | Earlier App observations | Earlier CLI observations |
| --- | --- | --- |
| Claude Code | Desktop Code bounded file Mission after reload | Authenticated bounded file Mission; separate clean install/removal |
| Codex | Windows App bounded native file Mission/readback | Clean-profile registration, source diagnostics/removal; separate file Mission |

Earlier observations do not establish the exact public candidate on every surface. Cursor and Antigravity observations apply only to beta.4 and earlier releases. See the selected [Release](https://github.com/404autumn/spsuwi8/releases) for current artifact evidence, known limitations and beta qualification scope. Provider-specific versions, account, OS, local import policy and native permissions may affect availability; do not treat another surface's result as yours.
