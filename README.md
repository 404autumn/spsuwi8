# spsuwi8

Plan a software project in ChatGPT, Claude Chat or Gemini Chat, then carry your research and reviewed design into a coding agent. You can also start directly in a coding agent. spsuwi8 uses the selected client's tools and permissions to work in the project you choose.

**0.1.0-beta.1** is a free public-beta candidate under the [MIT license](LICENSE). Participation requires no spsuwi8 registration or enrollment. AI providers set their own account requirements, charges and usage limits. Bundled third-party components retain their [licenses and notices](THIRD_PARTY_NOTICES.md).

- [Getting started](docs/getting-started.md) walks through planning, choosing an App or CLI, and transferring the matching Handoff.
- [Installation and client support](docs/installation.md) identifies the four Plugin directories, eight execution surfaces, and observed limitations.
- [User guide](docs/user-guide.md) describes the eight actions you can request.
- [Troubleshooting and feedback](docs/troubleshooting.md) covers integrity checks, recovery and voluntary reports.

The [release manifest](release-manifest.json) records the version, length and SHA-256 of each of the 21 original planning and workflow files. The standalone planning kit contains these originals and guides. The full source snapshot also contains the runtime, four Skills, build and package tests. In the full snapshot, run `npm ci`, `npm run validate` and `npm run pack:preview` with Node.js 22 or later. The resulting local archive is `dist/spsuwi8-0.1.0-beta.1.tgz`.

This candidate is undergoing qualification. Before authorizing beta writes, choose a project you can recover, review the selected target and check the result directly. Feedback is voluntary via GitHub Issues once available or 404autumn.dev@gmail.com. Keep credentials, sensitive information and private project materials out of public Issues.
