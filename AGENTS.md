# Windows Logseq DB 隔离测试

## 搭建环境

在项目根目录使用 PowerShell 7。准备一份本机安装的 Logseq DB 桌面版，然后执行：

```powershell
./scripts/setup-logseq-test.ps1
```

脚本默认使用用户目录下的 `AppData/Local/Programs/Logseq`。如果安装在别处，用 `-LogseqInstall` 指定包含 `Logseq.exe` 的目录。脚本在 `.test-env/logseq` 下准备独立的运行目录、用户数据和测试 home。更新宿主后，先正常关闭本项目的隔离窗口，等进程退出，再运行脚本刷新环境。

若手头已有构建好的 Char Spacing 发行包，可在初次搭建时用 `-PluginPackage` 指定包含 `package.json` 和 `dist/index.html` 的目录。脚本会把副本放在 `.test-env/logseq/fixtures/logseq-charspacing` 并登记到隔离实例。若该位置已有副本，先将旧副本移出再重新导入。

## 启动与测试

从项目根目录运行以下命令。重启前先正常关闭本项目的隔离窗口，并等待进程退出。

```powershell
$testRoot = (Resolve-Path -LiteralPath '.test-env/logseq').Path
$runtime = Join-Path $testRoot 'runtime'
$profile = Join-Path $testRoot 'profile'
Start-Process -FilePath "$runtime/Logseq.exe" `
  -ArgumentList @('--remote-debugging-address=127.0.0.1', '--remote-debugging-port=0', ('--user-data-dir="' + $profile + '"')) `
  -WorkingDirectory $runtime -WindowStyle Hidden `
  -RedirectStandardOutput "$testRoot/isolated-out.log" `
  -RedirectStandardError "$testRoot/isolated-err.log"
```

1. 在上述命令启动的隔离窗口中打开或新建 DB 测试图谱。图谱位于 `.test-env/logseq/home/logseq/graphs`，测试样本可放入 `.test-env/logseq/fixtures`。
2. 如果搭建时已导入发行包，在插件管理页确认该插件已加载。手动加载时，在隔离实例中启用开发者模式，选择「加载未打包插件」，指向含 `package.json` 的插件目录。也可以在实例关闭后，将该目录的绝对路径写入 `.test-env/logseq/home/.logseq/preferences.json` 的 `externals` 数组。
3. 每次更新测试用的构建产物后，在隔离实例中重载插件。测试只使用本项目的隔离启动进程和测试图谱。

## 调试

从 `.test-env/logseq/isolated-err.log` 的 `DevTools listening on` 行获取本次启动的端口。通过 `http://127.0.0.1:<端口>/json/list` 获取页面调试目标，连接对应的 `webSocketDebuggerUrl`，查看控制台、DOM 或插件 iframe。进程输出见 `isolated-out.log`，窗口导航及加载错误见 `lifecycle-trace.ndjson`。
