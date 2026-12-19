# logseq-plugin-charspacing

本仓库面向 Markdown 版 Logseq。插件逻辑根据 `v1.5.0` 发行包中的 JavaScript 恢复，并参考了公开的 `v1.1.9` 源码。Rollup 配置根据发行包中的依赖声明和入口 HTML 重建。

在项目根目录执行 `npm ci` 和 `npm run build` 可生成 `dist/index.html`。本项目使用 Node.js 22 验证构建。

在中英文单词间添加一个空格，看起来会更美观一点。不影响源文件，也不影响编辑模式，对你的内容无害。

Render an extra space between Chinese and Latin characters to make the document look better. This doesn't affect the source file, nor it affects the editing mode.

## 效果展示 (Showcase)

开启插件 (Enabled)：

![with](./with.png)

未开启插件 (Disabled)：

![without](./without.png)

## Buy me a coffee

如果您认为我所开发的软件对您有所帮助，并且愿意给予肯定和支持，不妨扫描下方的二维码进行打赏。感谢您的支持与关注。

![wx](https://user-images.githubusercontent.com/3410293/236807219-cf21180a-e7f8-44a9-abde-86e1e6df999b.jpg) ![ap](https://user-images.githubusercontent.com/3410293/236807256-f79768a7-16e0-4cbf-a9f3-93f230feee30.jpg)
