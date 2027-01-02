# Char Spacing Rev — Logseq 中英文间距插件

简体中文 | [English](./README.en.md)

Char Spacing Rev 是一款 Logseq 插件，在中文和英文字符之间显示额外间距，改善中英文混排的阅读体验。它不修改源文件，也不影响编辑模式，并支持 Logseq DB 图谱。

`Char Spacing Rev` 是已删库的 [Char Spacing](https://github.com/sethyuan/logseq-plugin-charspacing) 的续版，沿用原插件 ID `_sethyuan-logseq-charspacing`。如果已安装旧版，安装本插件会升级旧版，并保留原有设置。

## 效果展示

开启插件：

![开启字符间距的文本](./with.png)

未开启插件：

![未开启字符间距的文本](./without.png)

## 安装与使用

1. 下载 [GitHub Releases](https://github.com/ehehela/logseq-plugin-charspacing/releases) 中的 `logseq-plugin-charspacing-v*.zip` 并解压。
2. 在 Logseq 中启用开发者模式，打开插件页面，选择「加载未打包插件」，然后选择解压后包含 `package.json` 的目录。
3. 启用后阅读视图会自动调整间距。可在插件设置中开启斜杠间距，将 `人/天` 显示为 `人 / 天`。

## 构建与发布

使用 Node.js 22 构建。生成安装 ZIP 还需 PowerShell 7（`pwsh`）。

```sh
npm ci
npm run build
npm run package
```

加载源码目录时，构建入口为 `dist/index.html`。`npm run package` 会重新构建并把安装 ZIP 写入 `release/`。推送与 `package.json` 版本匹配的标签（例如 `v1.6.0`）后，工作流会构建安装 ZIP，并创建带有自动发行说明的 GitHub Release。若该标签已有 Release，工作流会上传安装 ZIP，并替换同名附件。

## 来源与许可

原作者是 Seth Yuan（`sethyuan`），现由 [ehehela](https://github.com/ehehela) 维护。插件逻辑从原项目 `sethyuan/logseq-plugin-charspacing` 的 `v1.5.0` 发行包恢复，参考了 [v1.1.9 源码镜像](https://github.com/qbosen/logseq-plugin-charspacing)，并加入 Logseq DB 渲染适配。项目按 [MIT 许可证](./LICENSE) 发布。
