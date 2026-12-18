<#
.SYNOPSIS
PowerShell runner for standalone skill repository prj-raci-decision-rights-matrix.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/prj-raci-decision-rights-matrix'
)

$ErrorActionPreference = 'Stop'
$SkillId = '427'
$SkillSlug = 'prj-raci-decision-rights-matrix'
$RepoUrl = 'https://github.com/vbc-official/prj-raci-decision-rights-matrix.git'

$RequiredInputs = @(
    @{ Field = 'Deliverables or Decisions List'; Detail = 'Key tasks, workstreams, or recurring decisions requiring role clarity.' },
    @{ Field = 'Stakeholder Roles'; Detail = 'Job titles or functional roles involved (use roles, not just individual names).' },
    @{ Field = 'Governance Constraints'; Detail = 'Compliance, legal, security, or executive sign-off requirements.' },
    @{ Field = 'Pain Points'; Detail = 'Current bottlenecks, dropped handoffs, or contested approvals.' }
)
$Checklist = @(
    'Validated RACI matrix for core project deliverables with zero rule violations.',
    'RAPID decision table for high-impact governance or architectural choices.',
    'Response SLA and escalation path for stalled ''C'' or ''A'' reviews.',
    'Stakeholder sign-off confirming role understanding.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Clarifying Ownership with RACI and RAPID Decision-Rights Matrices'
            Category = 'Operations, Projects & Leadership'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
