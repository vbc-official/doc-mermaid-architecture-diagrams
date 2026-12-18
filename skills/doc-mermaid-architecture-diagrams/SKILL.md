---
name: doc-mermaid-architecture-diagrams
description: >-
  Use when: Adding architecture, data-flow, or API sequence diagrams directly inside Markdown docs, RFCs, or GitHub READMEs. Designs clean, readable Mermaid diagrams (flowcharts, sequence diagrams, ER diagrams, and state machines) with strict syntax hygiene, clear grouping, and consistent visual hierarchy. Produces: Valid Mermaid fenced code block (` ```mermaid `) using the appropriate diagram type. | Kích hoạt khi cần: Vẽ sơ đồ Mermaid Flowchart, Sequence và ER sạch đẹp - Thiết kế sơ đồ Mermaid dễ đọc gồm flowchart, sequence, ER và state machine với cú pháp chuẩn, phân nhóm rõ ràng và phân cấp thị giác nhất quán..
---

# Creating Clean Mermaid Flowcharts, Sequence, and ER Diagrams (Vẽ sơ đồ Mermaid Flowchart, Sequence và ER sạch đẹp)

> **Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.
> **Category / Danh mục:** Technical & Business Writing | **Repository:** `vbc-official/doc-mermaid-architecture-diagrams`
> **VI Summary:** Thiết kế sơ đồ Mermaid dễ đọc gồm flowchart, sequence, ER và state machine với cú pháp chuẩn, phân nhóm rõ ràng và phân cấp thị giác nhất quán.

## 1. When to Use / Khi nào kích hoạt
- Adding architecture, data-flow, or API sequence diagrams directly inside Markdown docs, RFCs, or GitHub READMEs.
- Visualizing database schemas (ER diagrams) or order/payment state machines.
- Fixing broken or unreadable spaghetti Mermaid diagrams.

## 2. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn
- Clarity over completeness: a diagram with 8-15 well-grouped nodes communicates 10x better than a 60-node hairball.
- Strict Mermaid syntax hygiene: always quote labels containing spaces, parentheses, colons, or brackets to prevent parser crashes.
- Right diagram for the job: use `flowchart` for topology/decisions, `sequenceDiagram` for time-ordered interactions, `erDiagram` for schemas, and `stateDiagram-v2` for lifecycles.

## 3. Required Inputs / Dữ liệu đầu vào
| Input Field | Requirement & Format |
| :--- | :--- |
| **System or Process Description** | Components, actors, services, or entities and how they interact. |
| **Diagram Purpose & Audience** | What question the diagram answers (e.g., auth flow, deployment topology, data model). |
| **Diagram Type** | Flowchart (`flowchart TD/LR`), Sequence (`sequenceDiagram`), ER (`erDiagram`), or State (`stateDiagram-v2`). |
| **Grouping & Boundaries** | Trust boundaries, VPCs, services, or phases that should be grouped into subgraphs or boxes. |

## 4. Step-by-Step Workflow / Quy trình thực hiện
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

## 5. Rules, Formulas & Guardrails / Quy tắc kiểm soát
- Node Budget: Keep flowcharts to <= 15-20 nodes and sequence diagrams to <= 7 participants for readable rendering.
- Quote Rule: Always quote labels with special characters: `id["Label (Detail)"]`.
- No `end` IDs: Never name a node `end` in lowercase (it closes subgraphs); use `end_node["End"]`.

## 6. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu
### Common Pitfalls to Avoid
- [!] Unquoted parentheses or colons inside node labels causing Mermaid syntax errors.
- [!] Mixing synchronous and asynchronous flows without distinguishing arrow styles or labels.
- [!] Creating diagrams with 40+ crossing edges that become unreadable in GitHub or Notion.

### Verification Checklist
- [ ] Valid Mermaid fenced code block (` ```mermaid `) using the appropriate diagram type.
- [ ] All special-character labels properly quoted and no reserved words used as node IDs.
- [ ] Edges labeled with protocols, verbs, or branch conditions.
- [ ] Brief explanatory caption accompanying the diagram.
