$ErrorActionPreference = 'Stop'
$expectedSha = '264d5a3e07db64dc7808f465ec3c58989aadc2dd'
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
    if ($exitCode -ne 0) {
        throw "Private validation stage failed: $Name"
    }
    Write-Output "Private Developer Tools stage passed: $Name."
}

function Invoke-NodeTestSuite {
    $script:currentStage = 'node-test-suite'
    $suiteLog = Join-Path $logDirectory 'node-test-suite.log'
    $suiteExitCode = 1

    Push-Location $privateRepoPath
    try {
        & $npmCommand 'test' *> $suiteLog
        $suiteExitCode = $LASTEXITCODE
    }
    catch {
        $suiteExitCode = 1
    }
    finally {
        Pop-Location
    }

    if ($suiteExitCode -eq 0) {
        Remove-Item -LiteralPath $suiteLog -Force -ErrorAction SilentlyContinue
        Write-Output 'Private Developer Tools stage passed: node-test-suite.'
        return
    }

    $testRoot = Join-Path $privateRepoPath 'test'
    $testFiles = @(Get-ChildItem -LiteralPath $testRoot -Recurse -File -Filter '*.test.mjs' | Sort-Object FullName)
    $failedBuckets = 0
    for ($index = 0; $index -lt $testFiles.Count; $index++) {
        $relativePath = [System.IO.Path]::GetRelativePath($privateRepoPath, $testFiles[$index].FullName)
        $tapLog = Join-Path $logDirectory ('node-test-file-' + $index + '.tap')
        $fileExitCode = 1

        Push-Location $privateRepoPath
        try {
            & node --test --test-reporter=tap $relativePath *> $tapLog
            $fileExitCode = $LASTEXITCODE
        }
        catch {
            $fileExitCode = 1
        }
        finally {
            Pop-Location
        }

        if ($fileExitCode -ne 0) {
            $failedBuckets++
            $tapText = [System.IO.File]::ReadAllText($tapLog)
            $caseIds = @(
                [regex]::Matches($tapText, '(?m)^not ok\s+(\d+)') |
                    ForEach-Object { $_.Groups[1].Value } |
                    Sort-Object -Unique
            )
            $sourceLines = @(
                [regex]::Matches($tapText, '[A-Za-z0-9_.-]+\.test\.mjs:(\d+):\d+') |
                    ForEach-Object { $_.Groups[1].Value } |
                    Sort-Object -Unique
            )
            $allowedErrorNames = @('AssertionError', 'TypeError', 'ReferenceError', 'SyntaxError', 'RangeError', 'Error')
            $allowedErrorCodes = @('ERR_ASSERTION', 'ERR_MODULE_NOT_FOUND', 'ERR_MODULE_RESOLUTION', 'ERR_PACKAGE_PATH_NOT_EXPORTED', 'ERR_REQUIRE_ESM', 'ERR_UNSUPPORTED_DIR_IMPORT', 'ERR_INVALID_ARG_TYPE', 'ENOENT', 'EACCES', 'EPERM', 'EISDIR', 'ENOTDIR')
            $allowedFailureTypes = @('testCodeFailure', 'hookFailed', 'subtestsFailed', 'testTimeoutFailure', 'cancelledByParent')
            $errorNames = @(
                [regex]::Matches($tapText, "(?m)^\s*name:\s*'?([A-Za-z][A-Za-z0-9_]*)") |
                    ForEach-Object { $_.Groups[1].Value } |
                    Where-Object { $allowedErrorNames -contains $_ } |
                    Sort-Object -Unique
            )
            $errorCodes = @(
                [regex]::Matches($tapText, "(?m)^\s*code:\s*'?([A-Z][A-Z0-9_]*)") |
                    ForEach-Object { $_.Groups[1].Value } |
                    Where-Object { $allowedErrorCodes -contains $_ } |
                    Sort-Object -Unique
            )
            $failureTypes = @(
                [regex]::Matches($tapText, "(?m)^\s*failureType:\s*'?([A-Za-z][A-Za-z0-9_]*)") |
                    ForEach-Object { $_.Groups[1].Value } |
                    Where-Object { $allowedFailureTypes -contains $_ } |
                    Sort-Object -Unique
            )
            if ($caseIds.Count -eq 0) { $caseIds = @('unknown') }
            if ($sourceLines.Count -eq 0) { $sourceLines = @('unavailable') }
            if ($errorNames.Count -eq 0) { $errorNames = @('unavailable') }
            if ($errorCodes.Count -eq 0) { $errorCodes = @('unavailable') }
            if ($failureTypes.Count -eq 0) { $failureTypes = @('unavailable') }
            Write-Output ("Private Node test bucket {0} failed; case IDs: {1}; error types: {2}; error codes: {3}; failure types: {4}; source lines: {5}. Test names, paths, values and raw diagnostics withheld." -f $index, ($caseIds -join ','), ($errorNames -join ','), ($errorCodes -join ','), ($failureTypes -join ','), ($sourceLines -join ','))
        }

        Remove-Item -LiteralPath $tapLog -Force -ErrorAction SilentlyContinue
    }

    Remove-Item -LiteralPath $suiteLog -Force -ErrorAction SilentlyContinue
    if ($failedBuckets -eq 0) {
        Write-Output 'The combined Node test command failed, but every test file passed in isolation.'
        throw 'Private validation stage failed: node-test-suite-combined'
    }
    throw "Private validation stage failed: node-test-suite ($failedBuckets isolated file bucket(s))."
}

function Invoke-PythonAuditTests {
    $script:currentStage = 'python-audit-tests'
    $suiteLog = Join-Path $logDirectory 'python-audit-tests.log'
    $suiteExitCode = 1

    Push-Location $privateRepoPath
    try {
        & python -m unittest discover -s test -p 'test_*.py' *> $suiteLog
        $suiteExitCode = $LASTEXITCODE
    }
    catch {
        $suiteExitCode = 1
    }
    finally {
        Pop-Location
    }

    if ($suiteExitCode -eq 0) {
        Remove-Item -LiteralPath $suiteLog -Force -ErrorAction SilentlyContinue
        Write-Output 'Private Developer Tools stage passed: python-audit-tests.'
        return
    }

    $testRoot = Join-Path $privateRepoPath 'test'
    $testFiles = @(Get-ChildItem -LiteralPath $testRoot -Recurse -File -Filter 'test_*.py' | Sort-Object FullName)
    $failedBuckets = 0
    for ($index = 0; $index -lt $testFiles.Count; $index++) {
        $testDirectory = Split-Path -Parent $testFiles[$index].FullName
        $testPattern = Split-Path -Leaf $testFiles[$index].FullName
        $testLog = Join-Path $logDirectory ('python-test-file-' + $index + '.log')
        $fileExitCode = 1

        Push-Location $privateRepoPath
        try {
            & python -m unittest discover -s $testDirectory -p $testPattern *> $testLog
            $fileExitCode = $LASTEXITCODE
        }
        catch {
            $fileExitCode = 1
        }
        finally {
            Pop-Location
        }

        if ($fileExitCode -ne 0) {
            $failedBuckets++
            $testText = [System.IO.File]::ReadAllText($testLog)
            $caseCount = @([regex]::Matches($testText, '(?m)^(?:FAIL|ERROR):')).Count
            $sourceLines = @(
                [regex]::Matches($testText, '(?m)^\s*File ".*?", line (\d+)') |
                    ForEach-Object { $_.Groups[1].Value } |
                    Sort-Object -Unique
            )
            if ($caseCount -eq 0) { $caseCount = 'unknown' }
            if ($sourceLines.Count -eq 0) { $sourceLines = @('unavailable') }
            Write-Output ("Private Python test bucket {0} failed; failing cases: {1}; source lines: {2}. Test names, paths and diagnostics withheld." -f $index, $caseCount, ($sourceLines -join ','))
        }

        Remove-Item -LiteralPath $testLog -Force -ErrorAction SilentlyContinue
    }

    Remove-Item -LiteralPath $suiteLog -Force -ErrorAction SilentlyContinue
    if ($failedBuckets -eq 0) {
        Write-Output 'The combined Python audit command failed, but every test file passed in isolation.'
        throw 'Private validation stage failed: python-audit-tests-combined'
    }
    throw "Private validation stage failed: python-audit-tests ($failedBuckets isolated file bucket(s))."
}

try {
    if ($providedSha -notmatch '^[a-f0-9]{40}$' -or $providedSha -ne $expectedSha) {
        throw 'Configured revision does not match the reviewed immutable commit.'
    }
    if (-not (Test-Path -LiteralPath $privateRepoPath -PathType Container)) {
        throw 'Private source checkout is missing.'
    }
    $actualSha = (& git -C $privateRepoPath rev-parse HEAD 2>$null | Out-String).Trim()
    if ($LASTEXITCODE -ne 0 -or $actualSha -ne $expectedSha) {
        throw 'Private checkout SHA mismatch.'
    }
    $nodeVersion = (& node --version 2>$null | Out-String).Trim()
    if ($LASTEXITCODE -ne 0 -or $nodeVersion -ne 'v26.14.0') {
        throw 'Node.js runtime mismatch.'
    }
    $pythonVersion = (& python --version 2>&1 | Out-String).Trim()
    if ($LASTEXITCODE -ne 0 -or $pythonVersion -ne 'Python 3.15.2') {
        throw 'Python runtime mismatch.'
    }

    $npmCommand = if ($IsWindows) { 'npm.cmd' } else { 'npm' }
    $logDirectory = Join-Path ([System.IO.Path]::GetTempPath()) ('brightdesk-private-validation-' + [guid]::NewGuid().ToString('N'))
    New-Item -ItemType Directory -Path $logDirectory | Out-Null
    Write-Output "Validated exact private commit: $actualSha."
    Write-Output "Runtime checks passed: Node.js $nodeVersion; $pythonVersion."

    Invoke-PrivateStage -Name 'dependency-install' -Executable $npmCommand -Arguments @('ci', '--ignore-scripts', '--no-audit', '--no-fund')
    Invoke-PrivateStage -Name 'node-runtime-check' -Executable $npmCommand -Arguments @('run', 'check:node')
    Invoke-PrivateStage -Name 'syntax-check' -Executable $npmCommand -Arguments @('run', 'check')
    Invoke-NodeTestSuite
    Invoke-PythonAuditTests
    Write-Output 'All private Developer Tools validation stages passed on this operating system.'
}
catch {
    if ($script:currentStage -match '^(preflight|dependency-install|node-runtime-check|syntax-check|node-test-suite|python-audit-tests)$') {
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