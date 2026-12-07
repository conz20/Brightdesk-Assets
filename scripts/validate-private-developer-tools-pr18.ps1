$ErrorActionPreference = 'Stop'
$expectedSha = 'a6b6032ef9840b9941b0512fb5adec19be3b3712'
$providedSha = $env:BRIGHTDESK_EXPECTED_DASHBOARD_SHA
$privateRepoPath = Join-Path $PSScriptRoot '../private-developer-tools-pr18'
$logDirectory = Join-Path $env:RUNNER_TEMP ('brightdesk-devtools-pr18-' + [Guid]::NewGuid().ToString('N'))
$script:currentStage = 'preflight'

function Invoke-PrivateStage {
    param(
        [Parameter(Mandatory = $true)][string]$Name,
        [Parameter(Mandatory = $true)][string]$Executable,
        [Parameter(Mandatory = $true)][string[]]$Arguments
    )
    $script:currentStage = $Name
    $logPath = Join-Path $logDirectory ($Name + '.log')
    $exitCode = 1
    Push-Location $privateRepoPath
    try {
        & $Executable @Arguments *> $logPath
        $exitCode = $LASTEXITCODE
    }
    catch {
        $exitCode = 1
    }
    finally {
        Pop-Location
        Remove-Item -LiteralPath $logPath -Force -ErrorAction SilentlyContinue
    }
    if ($exitCode -ne 0) {
        throw "Private dashboard validation stage failed: $Name."
    }
    Write-Output "Private Developer Tools dashboard stage passed: $Name."
}

try {
    if (-not (Test-Path -LiteralPath $privateRepoPath -PathType Container)) {
        throw 'Private dashboard checkout is unavailable.'
    }
    if ($providedSha -ne $expectedSha) {
        throw 'The public validation target does not match the approved dashboard revision.'
    }

    New-Item -ItemType Directory -Path $logDirectory -Force | Out-Null
    $script:currentStage = 'exact-revision-check'
    Push-Location $privateRepoPath
    try {
        $actualSha = (& git rev-parse HEAD 2>$null).Trim()
        $gitExitCode = $LASTEXITCODE
    }
    finally {
        Pop-Location
    }
    if ($gitExitCode -ne 0 -or $actualSha -ne $expectedSha) {
        throw 'The dashboard checkout does not match the pinned revision.'
    }

    $script:currentStage = 'runtime-check'
    $nodeVersion = (& node --version).Trim()
    if ($nodeVersion -ne 'v24.22.2') {
        throw 'Node.js runtime does not match the dashboard branch pin.'
    }
    Write-Output "Validated exact private dashboard commit: $actualSha."
    Write-Output 'Dashboard runtime check passed: Node.js v24.22.2.'

    $npmCommand = if ($IsWindows) { 'npm.cmd' } else { 'npm' }
    Invoke-PrivateStage -Name 'dependency-install' -Executable $npmCommand -Arguments @(
        'ci', '--ignore-scripts', '--no-audit', '--no-fund'
    )
    Invoke-PrivateStage -Name 'node-runtime-check' -Executable $npmCommand -Arguments @('run', 'check:node')
    Invoke-PrivateStage -Name 'syntax-check' -Executable $npmCommand -Arguments @('run', 'check')
    Invoke-PrivateStage -Name 'node-test-suite' -Executable $npmCommand -Arguments @('test')
    Write-Output 'All private Developer Tools dashboard validation stages passed on this operating system.'
}
catch {
    Write-Output "Private Developer Tools dashboard validation failed at stage: $script:currentStage."
    throw 'Private Developer Tools dashboard validation failed; private diagnostics withheld.'
}
finally {
    if (Test-Path -LiteralPath $logDirectory) {
        Remove-Item -LiteralPath $logDirectory -Recurse -Force -ErrorAction SilentlyContinue
    }
}
