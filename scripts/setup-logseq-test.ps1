param(
  [string]$LogseqInstall = (Join-Path ([Environment]::GetFolderPath('UserProfile')) 'AppData/Local/Programs/Logseq'),
  [string]$PluginPackage
)

$ErrorActionPreference = 'Stop'
$project = Split-Path -Parent $PSScriptRoot
$testRoot = Join-Path $project '.test-env/logseq'
$runtime = Join-Path $testRoot 'runtime'
$app = Join-Path $runtime 'resources/app'
$preferences = Join-Path $testRoot 'home/.logseq/preferences.json'
$install = (Resolve-Path -LiteralPath $LogseqInstall).Path
$resources = Join-Path $install 'resources'

foreach ($file in @('Logseq.exe', 'resources/app.asar')) {
  if (!(Test-Path -LiteralPath (Join-Path $install $file) -PathType Leaf)) {
    throw "Logseq installation is missing $file."
  }
}

if ($PluginPackage) {
  $package = (Resolve-Path -LiteralPath $PluginPackage).Path
  $manifest = Get-Content -LiteralPath (Join-Path $package 'package.json') -Raw | ConvertFrom-Json
  if ($manifest.logseq.id -ne '_sethyuan-logseq-charspacing' -or
      $manifest.main -ne 'dist/index.html' -or
      !(Test-Path -LiteralPath (Join-Path $package $manifest.main) -PathType Leaf)) {
    throw 'Select a built Char Spacing package containing package.json and dist/index.html.'
  }
  $stagedPlugin = Join-Path $testRoot 'fixtures/logseq-charspacing'
  if (Test-Path -LiteralPath $stagedPlugin) {
    throw "A staged package already exists at $stagedPlugin. Move it aside before staging another."
  }
}

$directories = @($app, (Split-Path -Parent $preferences))
$directories += 'profile', 'logs', 'fixtures', 'home/logseq/graphs' | ForEach-Object { Join-Path $testRoot $_ }
New-Item -ItemType Directory -Force -Path $directories | Out-Null
Get-ChildItem -LiteralPath $install -File |
  Where-Object { $_.Name -eq 'Logseq.exe' -or $_.Extension -in '.dll', '.pak', '.dat', '.bin' -or $_.Name -eq 'vk_swiftshader_icd.json' } |
  Copy-Item -Destination $runtime -Force
Copy-Item -LiteralPath (Join-Path $install 'locales') -Destination $runtime -Recurse -Force
Copy-Item -LiteralPath (Join-Path $PSScriptRoot 'logseq-test-bootstrap.cjs') -Destination (Join-Path $app 'bootstrap.cjs') -Force
@{
  name = 'logseq-charspacing-db-test'
  version = (Get-Item -LiteralPath (Join-Path $install 'Logseq.exe')).VersionInfo.FileVersion
  main = 'bootstrap.cjs'
  logseqResources = $resources
} | ConvertTo-Json | Set-Content -LiteralPath (Join-Path $app 'package.json') -Encoding utf8

if ($PluginPackage) {
  New-Item -ItemType Directory -Path $stagedPlugin | Out-Null
  foreach ($name in @('package.json', 'dist', 'icon.png', 'README.md')) {
    $source = Join-Path $package $name
    if (Test-Path -LiteralPath $source) {
      Copy-Item -LiteralPath $source -Destination $stagedPlugin -Recurse
    }
  }
  $config = if (Test-Path -LiteralPath $preferences) {
    Get-Content -LiteralPath $preferences -Raw | ConvertFrom-Json -AsHashtable
  } else {
    @{}
  }
  $config.externals = @($config.externals | Where-Object { $_ -and $_ -ne $stagedPlugin }) + $stagedPlugin
  $config | ConvertTo-Json -Depth 100 | Set-Content -LiteralPath $preferences -Encoding utf8
}
Write-Output "Logseq DB test environment: $testRoot"
