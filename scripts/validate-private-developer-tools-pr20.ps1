$ErrorActionPreference = 'Stop'
$expectedSha = '50b857ab139eb093b2561f7721acb1352f94197c'
$providedSha = $env:BRIGHTDESK_EXPECTED_SKILL_SHA
$privateRepoPath = Join-Path $PSScriptRoot '../private-developer-tools-pr20'

try {
    if (-not (Test-Path -LiteralPath $privateRepoPath -PathType Container)) {
        throw 'Private Codex skill checkout is unavailable.'
    }
    if ($providedSha -ne $expectedSha) {
        throw 'The Codex skill validation target does not match the approved revision.'
    }

    Push-Location $privateRepoPath
    try {
        $actualSha = (& git rev-parse HEAD 2>$null).Trim()
        $gitExitCode = $LASTEXITCODE
    }
    finally {
        Pop-Location
    }
    if ($gitExitCode -ne 0 -or $actualSha -ne $expectedSha) {
        throw 'The Codex skill checkout does not match the pinned revision.'
    }

    $skillPath = Join-Path $privateRepoPath '.agents/skills/brightdesk-engineering/SKILL.md'
    if (-not (Test-Path -LiteralPath $skillPath -PathType Leaf)) {
        throw 'Codex skill manifest is missing.'
    }
    $skill = Get-Content -LiteralPath $skillPath -Raw
    $lines = @(Get-Content -LiteralPath $skillPath)
    if ($lines.Count -lt 4 -or $lines[0] -ne '---' -or
        $lines[1] -ne 'name: brightdesk-engineering' -or
        $lines[2] -notmatch '^description:\s*\S' -or $lines[3] -ne '---') {
        throw 'Codex skill YAML frontmatter is invalid.'
    }

    $companions = @(
        '.github/skills/brightdesk-safe-github-change/SKILL.md',
        '.github/skills/code-review/SKILL.md',
        '.github/skills/brightdesk-evidence-verification/SKILL.md',
        '.github/skills/brightdesk-portfolio-boundaries/SKILL.md',
        '.github/skills/brightdesk-assets-and-licensing/SKILL.md',
        '.github/skills/brightdesk-accessibility-review/SKILL.md',
        '.github/skills/brightdesk-release-readiness/SKILL.md'
    )
    foreach ($relativePath in $companions) {
        $path = Join-Path $privateRepoPath $relativePath
        if (-not (Test-Path -LiteralPath $path -PathType Leaf)) {
            throw 'A canonical Brightdesk companion procedure is missing.'
        }
        if (-not $skill.Contains($relativePath)) {
            throw 'A canonical companion procedure is not linked from the Codex skill.'
        }
    }
    Write-Output 'Codex skill exact revision, YAML manifest and seven companion procedures passed.'
}
catch {
    throw 'Codex skill validation failed; private diagnostics withheld.'
}
