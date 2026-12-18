# Creating Clean Mermaid Flowcharts, Sequence, and ER Diagrams (Vẽ sơ đồ Mermaid Flowchart, Sequence và ER sạch đẹp)

> **Category / Danh mục:** Technical & Business Writing | **Repository:** `vbc-official/doc-mermaid-architecture-diagrams` | **License:** MIT

- **EN:** Designs clean, readable Mermaid diagrams (flowcharts, sequence diagrams, ER diagrams, and state machines) with strict syntax hygiene, clear grouping, and consistent visual hierarchy.
- **VI:** **Vẽ sơ đồ Mermaid Flowchart, Sequence và ER sạch đẹp** - Thiết kế sơ đồ Mermaid dễ đọc gồm flowchart, sequence, ER và state machine với cú pháp chuẩn, phân nhóm rõ ràng và phân cấp thị giác nhất quán.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Creating Clean Mermaid Flowcharts, Sequence, and ER Diagrams** (**Vẽ sơ đồ Mermaid Flowchart, Sequence và ER sạch đẹp**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Adding architecture, data-flow, or API sequence diagrams directly inside Markdown docs, RFCs, or GitHub READMEs.
- Visualizing database schemas (ER diagrams) or order/payment state machines.
- Fixing broken or unreadable spaghetti Mermaid diagrams.

**Sample Prompts (EN / VI):**
- *"Use `doc-mermaid-architecture-diagrams` to execute Creating Clean Mermaid Flowcharts, Sequence, and ER Diagrams for my current project."*
- *"Áp dụng skill `doc-mermaid-architecture-diagrams` (Vẽ sơ đồ Mermaid Flowchart, Sequence và ER sạch đẹp) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Creating Clean Mermaid Flowcharts, Sequence, and ER Diagrams."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Clarity over completeness: a diagram with 8-15 well-grouped nodes communicates 10x better than a 60-node hairball.
- Strict Mermaid syntax hygiene: always quote labels containing spaces, parentheses, colons, or brackets to prevent parser crashes.
- Right diagram for the job: use `flowchart` for topology/decisions, `sequenceDiagram` for time-ordered interactions, `erDiagram` for schemas, and `stateDiagram-v2` for lifecycles.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **System or Process Description** | Components, actors, services, or entities and how they interact. |
| **Diagram Purpose & Audience** | What question the diagram answers (e.g., auth flow, deployment topology, data model). |
| **Diagram Type** | Flowchart (`flowchart TD/LR`), Sequence (`sequenceDiagram`), ER (`erDiagram`), or State (`stateDiagram-v2`). |
| **Grouping & Boundaries** | Trust boundaries, VPCs, services, or phases that should be grouped into subgraphs or boxes. |

**Sample JSON Payload (`input.json`):**
```json
{
  "System or Process Description": "<Components, actors, services, or entities and ho>",
  "Diagram Purpose & Audience": "<What question the diagram answers (e.g., auth fl>",
  "Diagram Type": "<Flowchart (`flowchart TD/LR`), Sequence (`sequen>",
  "Grouping & Boundaries": "<Trust boundaries, VPCs, services, or phases that>"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Select the Optimal Diagram Type and Direction
  - Choose `flowchart LR` for left-to-right pipelines, `flowchart TD` for hierarchies/decisions, `sequenceDiagram` for request/response timing, or `erDiagram` for tables.
  - Limit scope to one cohesive view; split huge systems into Overview + Detail diagrams.

### Step 2: Define Clean Node IDs and Quoted Labels
  - Use short, semantic alphanumeric IDs (`api_gw`, `auth_svc`, `pg_db`) and wrap human-readable labels in double quotes (`api_gw["API Gateway (Kong)"]`).
  - Avoid HTML tags (`<br/>`, `<b>`) inside labels unless required by the target renderer.

### Step 3: Organize Boundaries with Subgraphs and Participants
  - Group related nodes using `subgraph` blocks (e.g., `Client`, `Control Plane`, `Data Layer`) with clear titles.
  - In sequence diagrams, declare `participant` aliases in left-to-right logical order (Caller -> Gateway -> Service -> DB).

### Step 4: Label Every Edge with Protocols or Conditions
  - Annotate arrows with the action, protocol, or decision branch (`-->|"HTTPS / JSON"|`, `-->|"Yes (valid)"|`).
  - Use dashed lines (`-.->`) for async events, webhooks, or optional paths, and solid lines (`-->`) for synchronous calls.

### Step 5: Verify Syntax and Visual Balance
  - Check for reserved keywords (`end`, `graph`, `subgraph`) used as bare node IDs and rename them.
  - Include a 2-sentence caption below the diagram explaining the key takeaway.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- Node Budget: Keep flowcharts to <= 15-20 nodes and sequence diagrams to <= 7 participants for readable rendering.
- Quote Rule: Always quote labels with special characters: `id["Label (Detail)"]`.
- No `end` IDs: Never name a node `end` in lowercase (it closes subgraphs); use `end_node["End"]`.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Unquoted parentheses or colons inside node labels causing Mermaid syntax errors.
- [!] Mixing synchronous and asynchronous flows without distinguishing arrow styles or labels.
- [!] Creating diagrams with 40+ crossing edges that become unreadable in GitHub or Notion.

### Verification Checklist
- [ ] Valid Mermaid fenced code block (` ```mermaid `) using the appropriate diagram type.
- [ ] All special-character labels properly quoted and no reserved words used as node IDs.
- [ ] Edges labeled with protocols, verbs, or branch conditions.
- [ ] Brief explanatory caption accompanying the diagram.

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/doc-mermaid-architecture-diagrams.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\doc-mermaid-architecture-diagrams` (Windows) or `~/.gemini/config/plugins/doc-mermaid-architecture-diagrams` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/doc-mermaid-architecture-diagrams/` into `.agents/skills/doc-mermaid-architecture-diagrams` or `.claude/skills/doc-mermaid-architecture-diagrams`.

### Repository Layout / Cấu trúc tệp
```text
doc-mermaid-architecture-diagrams/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/doc-mermaid-architecture-diagrams/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
