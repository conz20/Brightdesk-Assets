$ErrorActionPreference = 'Stop'
$expectedSha = '706b82941445b828d38f08b52d617cc8399e0767'
$providedSha = $env:BRIGHTDESK_EXPECTED_SHA
$privateRepoPath = Join-Path $PSScriptRoot '../private-developer-tools'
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
    Write-Output "Private Developer Tools stage passed: $Name."
}

try {
    if ($providedSha -notmatch '^[a-f0-9]{40}$' -or $providedSha -ne $expectedSha) {
        throw 'Configured revision does not match the reviewed immutable commit.'
    }
    if (-not (Test-Path -LiteralPath $privateRepoPath -PathType Container)) {
        throw 'Private source checkout is missing.'
    }
    $actualSha = (& git -C $privateRepoPath rev-parse HEAD 2>$null | Out-String).Trim()
    if ($LASTEXITCODE -ne 0 -or $actualSha -ne $expectedSha) { throw 'Private checkout SHA mismatch.' }
    $nodeVersion = (& node --version 2>$null | Out-String).Trim()
    if ($LASTEXITCODE -ne 0 -or $nodeVersion -ne 'v26.14.0') { throw 'Node.js runtime mismatch.' }
    $pythonVersion = (& python --version 2>&1 | Out-String).Trim()
    if ($LASTEXITCODE -ne 0 -or $pythonVersion -ne 'Python 3.15.2') { throw 'Python runtime mismatch.' }

    $npmCommand = if ($IsWindows) { 'npm.cmd' } else { 'npm' }
    $logDirectory = Join-Path ([System.IO.Path]::GetTempPath()) ('brightdesk-private-validation-' + [guid]::NewGuid().ToString('N'))
    New-Item -ItemType Directory -Path $logDirectory | Out-Null
    Write-Output "Validated exact private commit: $actualSha."
    Write-Output "Runtime checks passed: Node.js $nodeVersion; $pythonVersion."

    Invoke-PrivateStage -Name 'dependency-install' -Executable $npmCommand -Arguments @('ci', '--ignore-scripts', '--no-audit', '--no-fund')
    Invoke-PrivateStage -Name 'node-runtime-check' -Executable $npmCommand -Arguments @('run', 'check:node')
    Invoke-PrivateStage -Name 'syntax-check' -Executable $npmCommand -Arguments @('run', 'check')
    Invoke-PrivateStage -Name 'node-test-suite' -Executable $npmCommand -Arguments @('test')
    Invoke-PrivateStage -Name 'python-audit-tests' -Executable 'python' -Arguments @('-m', 'unittest', 'discover', '-s', 'test', '-p', 'test_*.py')
    Write-Output 'All private Developer Tools validation stages passed on this operating system.'
}
catch {
    if ($script:currentStage -match '^(preflight|dependency-install|node-runtime-check|syntax-check|node-test-suite|python-audit-tests)
finally {
    if ($logDirectory -and (Test-Path -LiteralPath $logDirectory)) {
        Remove-Item -LiteralPath $logDirectory -Recurse -Force -ErrorAction SilentlyContinue
    }
}) {
        [Console]::Error.WriteLine("Private Developer Tools validation failed during stage: $script:currentStage. Private diagnostics withheld.")
    }
    else {
        [Console]::Error.WriteLine('Private Developer Tools validation failed. Private diagnostics have been withheld.')
    }
    exit 1
}
finally {
    if ($logDirectory -and (Test-Path -LiteralPath $logDirectory)) {
        Remove-Item -LiteralPath $logDirectory -Recurse -Force -ErrorAction SilentlyContinue
    }
}