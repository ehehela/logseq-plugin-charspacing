# Char Spacing Rev

在中英文单词间添加一个空格，看起来会更美观一点。不影响源文件，也不影响编辑模式，对你的内容无害。

Render an extra space between Chinese and Latin characters to make the document look better. This doesn't affect the source file, nor it affects the editing mode.

`Char Spacing Rev`是已删库的[`Char Spacing`](https://github.com/sethyuan/logseq-plugin-charspacing)的续版，沿用原插件 ID `_sethyuan-logseq-charspacing`。如果已安装旧版，安装本插件会升级旧版，并保留原有设置。

`Char Spacing Rev` continues the original [`Char Spacing`](https://github.com/sethyuan/logseq-plugin-charspacing) plugin, whose repository has been deleted. It keeps the original plugin ID, `_sethyuan-logseq-charspacing`. If you already have the original plugin installed, installing this version will upgrade it in place and preserve your settings.

## 效果展示 · Showcase

开启插件 (Enabled)：

![with](./with.png)

未开启插件 (Disabled)：

![without](./without.png)

## 安装与使用 · Installation

1. 下载 [GitHub Releases](https://github.com/ehehela/logseq-plugin-charspacing/releases) 中的 `logseq-plugin-charspacing-v*.zip` 并解压。
2. 在 Logseq 中启用开发者模式，打开插件页面，选择「加载未打包插件」，然后选择解压后包含 `package.json` 的目录。
3. 启用后阅读视图会自动调整间距。可在插件设置中开启斜杠间距，将 `人/天` 显示为 `人 / 天`。

Download and extract the plugin ZIP from GitHub Releases. Enable Developer Mode in Logseq, choose **Load unpacked plugin**, and select the extracted folder containing `package.json`. Spacing is applied automatically in the reading view. The slash-spacing option is available in plugin settings.

## 构建与发布 · Build and release

使用 Node.js 22 构建。生成安装 ZIP 还需 PowerShell 7（`pwsh`）。

```sh
npm ci
npm run build
npm run package
```

加载源码目录时，构建入口为 `dist/index.html`。`npm run package` 会重新构建并把安装 ZIP 写入 `release/`。推送与 `package.json` 版本匹配的标签（例如 `v1.6.0`）后，工作流会构建安装 ZIP，并创建带有自动发行说明的 GitHub Release。若该标签已有 Release，工作流会上传安装 ZIP，并替换同名附件。

## 来源与许可 · Credits and license

原作者是 Seth Yuan（`sethyuan`），现由 [ehehela](https://github.com/ehehela) 维护。插件逻辑从原项目 `sethyuan/logseq-plugin-charspacing` 的 `v1.5.0` 发行包恢复，参考了 [v1.1.9 源码镜像](https://github.com/qbosen/logseq-plugin-charspacing)，并加入 Logseq DB 渲染适配。项目按 [MIT 许可证](./LICENSE) 发布。
