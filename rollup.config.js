const html = require("@rollup/plugin-html");
const { nodeResolve } = require("@rollup/plugin-node-resolve");
const { swc } = require("rollup-plugin-swc3");
const { title } = require("./package.json");

module.exports = {
  input: "src/index.js",
  output: {
    dir: "dist",
    format: "es",
    entryFileNames: "[name].[hash].js",
  },
  plugins: [
    nodeResolve({ browser: true }),
    swc({ jsc: { target: "es2020" } }),
    html({
      title,
      template: ({ files, title }) => {
        const entry = files.js.find((file) => file.isEntry).fileName;
        return `<!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>${title}</title>
  <link rel="icon" href="data:" />
  <link rel="modulepreload" as="script" href="${entry}" />
</head>

<body>
  <script type="module" src="${entry}"></script>
</body>

</html>
`;
      },
    }),
  ],
};
