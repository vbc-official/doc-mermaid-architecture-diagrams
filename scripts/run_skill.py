#!/usr/bin/env python3
"""Python runner and input validator for doc-mermaid-architecture-diagrams."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "408",
  "slug": "doc-mermaid-architecture-diagrams",
  "title": "Creating Clean Mermaid Flowcharts, Sequence, and ER Diagrams",
  "description": "Designs clean, readable Mermaid diagrams (flowcharts, sequence diagrams, ER diagrams, and state machines) with strict syntax hygiene, clear grouping, and consistent visual hierarchy.",
  "category": "Technical & Business Writing",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "System or Process Description",
      "detail": "Components, actors, services, or entities and how they interact."
    },
    {
      "field": "Diagram Purpose & Audience",
      "detail": "What question the diagram answers (e.g., auth flow, deployment topology, data model)."
    },
    {
      "field": "Diagram Type",
      "detail": "Flowchart (`flowchart TD/LR`), Sequence (`sequenceDiagram`), ER (`erDiagram`), or State (`stateDiagram-v2`)."
    },
    {
      "field": "Grouping & Boundaries",
      "detail": "Trust boundaries, VPCs, services, or phases that should be grouped into subgraphs or boxes."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Select the Optimal Diagram Type and Direction",
      "actions": [
        "Choose `flowchart LR` for left-to-right pipelines, `flowchart TD` for hierarchies/decisions, `sequenceDiagram` for request/response timing, or `erDiagram` for tables.",
        "Limit scope to one cohesive view; split huge systems into Overview + Detail diagrams."
      ]
    },
    {
      "stepTitle": "Define Clean Node IDs and Quoted Labels",
      "actions": [
        "Use short, semantic alphanumeric IDs (`api_gw`, `auth_svc`, `pg_db`) and wrap human-readable labels in double quotes (`api_gw[\"API Gateway (Kong)\"]`).",
        "Avoid HTML tags (`<br/>`, `<b>`) inside labels unless required by the target renderer."
      ]
    },
    {
      "stepTitle": "Organize Boundaries with Subgraphs and Participants",
      "actions": [
        "Group related nodes using `subgraph` blocks (e.g., `Client`, `Control Plane`, `Data Layer`) with clear titles.",
        "In sequence diagrams, declare `participant` aliases in left-to-right logical order (Caller -> Gateway -> Service -> DB)."
      ]
    },
    {
      "stepTitle": "Label Every Edge with Protocols or Conditions",
      "actions": [
        "Annotate arrows with the action, protocol, or decision branch (`-->|\"HTTPS / JSON\"|`, `-->|\"Yes (valid)\"|`).",
        "Use dashed lines (`-.->`) for async events, webhooks, or optional paths, and solid lines (`-->`) for synchronous calls."
      ]
    },
    {
      "stepTitle": "Verify Syntax and Visual Balance",
      "actions": [
        "Check for reserved keywords (`end`, `graph`, `subgraph`) used as bare node IDs and rename them.",
        "Include a 2-sentence caption below the diagram explaining the key takeaway."
      ]
    }
  ],
  "rules": [
    "Node Budget: Keep flowcharts to <= 15-20 nodes and sequence diagrams to <= 7 participants for readable rendering.",
    "Quote Rule: Always quote labels with special characters: `id[\"Label (Detail)\"]`.",
    "No `end` IDs: Never name a node `end` in lowercase (it closes subgraphs); use `end_node[\"End\"]`."
  ],
  "pitfalls": [
    "Unquoted parentheses or colons inside node labels causing Mermaid syntax errors.",
    "Mixing synchronous and asynchronous flows without distinguishing arrow styles or labels.",
    "Creating diagrams with 40+ crossing edges that become unreadable in GitHub or Notion."
  ],
  "checklist": [
    "Valid Mermaid fenced code block (` ```mermaid `) using the appropriate diagram type.",
    "All special-character labels properly quoted and no reserved words used as node IDs.",
    "Edges labeled with protocols, verbs, or branch conditions.",
    "Brief explanatory caption accompanying the diagram."
  ]
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
