<#
.SYNOPSIS
PowerShell runner for standalone skill repository doc-mermaid-architecture-diagrams.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/doc-mermaid-architecture-diagrams'
)

$ErrorActionPreference = 'Stop'
$SkillId = '408'
$SkillSlug = 'doc-mermaid-architecture-diagrams'
$RepoUrl = 'https://github.com/vbc-official/doc-mermaid-architecture-diagrams.git'

$RequiredInputs = @(
    @{ Field = 'System or Process Description'; Detail = 'Components, actors, services, or entities and how they interact.' },
    @{ Field = 'Diagram Purpose & Audience'; Detail = 'What question the diagram answers (e.g., auth flow, deployment topology, data model).' },
    @{ Field = 'Diagram Type'; Detail = 'Flowchart (`flowchart TD/LR`), Sequence (`sequenceDiagram`), ER (`erDiagram`), or State (`stateDiagram-v2`).' },
    @{ Field = 'Grouping & Boundaries'; Detail = 'Trust boundaries, VPCs, services, or phases that should be grouped into subgraphs or boxes.' }
)
$Checklist = @(
    'Valid Mermaid fenced code block (` ```mermaid `) using the appropriate diagram type.',
    'All special-character labels properly quoted and no reserved words used as node IDs.',
    'Edges labeled with protocols, verbs, or branch conditions.',
    'Brief explanatory caption accompanying the diagram.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Creating Clean Mermaid Flowcharts, Sequence, and ER Diagrams'
            Category = 'Technical & Business Writing'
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
