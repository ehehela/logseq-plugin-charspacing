# Char Spacing 开发与测试

只在隔离 Logseq 会话中运行集成测试。启动、调试和清理会话时，遵循`logseq-test-env`的[自动化指南](../logseq-test-env/AUTOMATION.md)。

## 自动化回归

1. 从本仓库根目录构建并启动隔离会话。缺少依赖时先运行 `npm ci`。

   ```powershell
   npm run build
   $run = & ../logseq-test-env/logseq-test.ps1 -Name charspacing -PluginPath (Get-Location).Path -ShowWindow
   ```

2. 用 Node.js 22 或更新版本调用共享脚本导入 [tests/fixtures/Demo.zip](tests/fixtures/Demo.zip)，再运行回归。

   ```powershell
   node ../logseq-test-env/import-graph.cjs $run.DebugLog tests/fixtures/Demo.zip 'Char Spacing Fixture'
   if ($LASTEXITCODE -ne 0) { throw 'Test graph import failed' }
   node tests/verify.cjs $run.DebugLog
   ```

## 提交消息

使用约定式提交（Conventional Commits）。标题采用 `<type>: <description>`，需要注明范围时使用 `<type>(<scope>): <description>`。例如 `test: migrate regression tests to the shared Logseq environment`。
