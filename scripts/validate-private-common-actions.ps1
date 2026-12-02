$ErrorActionPreference = 'Stop'
$expectedSha = '42287ea8c7051829a5822ddf0a72b4325b917f8f'
$privateRepoPath = Join-Path $PSScriptRoot '../private-common-actions'
$logDirectory = $null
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
    if ($exitCode -ne 0) { throw "Private validation stage failed: $Name" }
    Write-Output "Private Common Actions stage passed: $Name."
}

try {
    if ($env:BRIGHTDESK_EXPECTED_SHA -ne $expectedSha) {
        throw 'Configured revision does not match the reviewed immutable commit.'
    }
    if (-not (Test-Path -LiteralPath $privateRepoPath -PathType Container)) {
        throw 'Private Common Actions checkout is missing.'
    }

    $actualSha = (& git -C $privateRepoPath rev-parse HEAD 2>$null | Out-String).Trim()
    if ($LASTEXITCODE -ne 0 -or $actualSha -ne $expectedSha) {
        throw 'Private checkout SHA mismatch.'
    }

    $nodeVersion = (& node --version 2>$null | Out-String).Trim()
    if ($LASTEXITCODE -ne 0 -or $nodeVersion -ne 'v26.14.0') {
        throw 'Node.js runtime mismatch.'
    }

    $npmCommand = if ($IsWindows) { 'npm.cmd' } else { 'npm' }
    $logDirectory = Join-Path ([System.IO.Path]::GetTempPath()) ('brightdesk-common-actions-validation-' + [guid]::NewGuid().ToString('N'))
    New-Item -ItemType Directory -Path $logDirectory | Out-Null

    Write-Output "Validated exact private commit: $actualSha."
    Write-Output "Runtime check passed: Node.js $nodeVersion."

    Invoke-PrivateStage -Name 'dependency-install' -Executable $npmCommand -Arguments @('ci', '--ignore-scripts', '--no-audit', '--no-fund')
    Invoke-PrivateStage -Name 'node-runtime-check' -Executable $npmCommand -Arguments @('run', 'check:node')
    Invoke-PrivateStage -Name 'syntax-check' -Executable $npmCommand -Arguments @('run', 'check')
    Invoke-PrivateStage -Name 'contract-tests' -Executable $npmCommand -Arguments @('test')
    Invoke-PrivateStage -Name 'action-contract-verification' -Executable $npmCommand -Arguments @('run', 'verify')
    Invoke-PrivateStage -Name 'readme-visual-validation' -Executable $npmCommand -Arguments @('run', 'validate:readme-visuals')

    Write-Output 'All private Common Actions validation stages passed on this operating system.'
}
catch {
    if ($script:currentStage -match '^(preflight|dependency-install|node-runtime-check|syntax-check|contract-tests|action-contract-verification|readme-visual-validation)$') {
        [Console]::Error.WriteLine("Private Common Actions validation failed during stage: $script:currentStage. Private diagnostics withheld.")
    }
    else {
        [Console]::Error.WriteLine('Private Common Actions validation failed. Private diagnostics have been withheld.')
    }
    exit 1
}
finally {
    if ($logDirectory -and (Test-Path -LiteralPath $logDirectory)) {
        Remove-Item -LiteralPath $logDirectory -Recurse -Force -ErrorAction SilentlyContinue
    }
}