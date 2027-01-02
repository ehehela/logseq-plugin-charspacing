# Char Spacing Rev — Chinese–English Spacing for Logseq

[简体中文](./README.md) | English

Char Spacing Rev is a Logseq plugin that adds visual spacing between Chinese and Latin characters for more readable mixed-language text. It does not change the source file or affect editing mode, and supports Logseq DB graphs.

This plugin continues the original [Char Spacing](https://github.com/sethyuan/logseq-plugin-charspacing), whose repository has been deleted. It keeps the original plugin ID, `_sethyuan-logseq-charspacing`. If you already have the original plugin installed, installing this version will upgrade it in place and preserve your settings.

## Showcase

Enabled:

![Text with character spacing enabled](./with.png)

Disabled:

![Text with character spacing disabled](./without.png)

## Installation and usage

1. Download `logseq-plugin-charspacing-v*.zip` from [GitHub Releases](https://github.com/ehehela/logseq-plugin-charspacing/releases) and extract it.
2. Enable Developer Mode in Logseq, open the plugins page, choose **Load unpacked plugin**, and select the extracted folder containing `package.json`.
3. Spacing is applied automatically in the reading view. In the plugin settings, you can also enable slash spacing to display `人/天` as `人 / 天`.

## Build and release

Build with Node.js 22. Creating the installation ZIP also requires PowerShell 7 (`pwsh`).

```sh
npm ci
npm run build
npm run package
```

When loading the source directory, the build entry point is `dist/index.html`. `npm run package` rebuilds the plugin and writes the installation ZIP to `release/`. Pushing a tag that matches the version in `package.json` (for example, `v1.6.0`) triggers a workflow that builds the installation ZIP and creates a GitHub Release with automatically generated release notes. If a Release already exists for that tag, the workflow uploads the ZIP and replaces any attachment with the same name.

## Credits and license

Originally created by Seth Yuan (`sethyuan`), the plugin is now maintained by [ehehela](https://github.com/ehehela). Its logic was recovered from the original `sethyuan/logseq-plugin-charspacing` `v1.5.0` release, with reference to a [v1.1.9 source mirror](https://github.com/qbosen/logseq-plugin-charspacing), and adapted for Logseq DB rendering. The project is released under the [MIT license](./LICENSE).
