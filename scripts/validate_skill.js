#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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
};

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function renderFullPlaybook(payload) {
  const val = validateInput(payload || {});
  const out = [
    `# Playbook: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `Ready: ${val.ready} (${val.readinessPercent}%)`,
    "",
    "## Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((s, i) => {
    out.push(`${i + 1}. ${s.stepTitle}`);
    s.actions.forEach((a) => out.push(`   - ${a}`));
  });
  out.push("", "## Rules");
  SKILL_SPEC.rules.forEach((r) => out.push(`- ${r}`));
  return out.join("\n");
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
