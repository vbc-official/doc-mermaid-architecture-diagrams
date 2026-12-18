import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
