# Clarifying Ownership with RACI and RAPID Decision-Rights Matrices (Phân định quyền sở hữu bằng ma trận RACI và RAPID)

> **Category / Danh mục:** Operations, Projects & Leadership | **Repository:** `vbc-official/prj-raci-decision-rights-matrix` | **License:** MIT

- **EN:** Builds unambiguous RACI execution matrices and RAPID decision-rights frameworks so cross-functional teams eliminate duplicated effort, decision bottlenecks, and accountability gaps.
- **VI:** **Phân định quyền sở hữu bằng ma trận RACI và RAPID** - Xây dựng ma trận thực thi RACI và khung quyền quyết định RAPID giúp các nhóm liên phòng ban xóa bỏ chồng chéo công việc, điểm nghẽn và khoảng trống trách nhiệm.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Clarifying Ownership with RACI and RAPID Decision-Rights Matrices** (**Phân định quyền sở hữu bằng ma trận RACI và RAPID**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Multiple teams are stepping on each other's toes or assuming someone else owns a critical deliverable.
- High-stakes strategic or architectural decisions stall because too many stakeholders claim veto power.
- Onboarding a new cross-functional program where execution roles and approval gates must be explicit.

**Sample Prompts (EN / VI):**
- *"Use `prj-raci-decision-rights-matrix` to execute Clarifying Ownership with RACI and RAPID Decision-Rights Matrices for my current project."*
- *"Áp dụng skill `prj-raci-decision-rights-matrix` (Phân định quyền sở hữu bằng ma trận RACI và RAPID) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Clarifying Ownership with RACI and RAPID Decision-Rights Matrices."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Single Accountable Rule: every row in a RACI matrix must have exactly one 'A' (Accountable) owner who holds final sign-off.
- Separate execution (RACI) from high-stakes decision-making (RAPID) when approval chains are complex.
- Minimize Consulted ('C') roles to true subject-matter experts whose input changes the outcome; move everyone else to Informed ('I').

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Deliverables or Decisions List** | Key tasks, workstreams, or recurring decisions requiring role clarity. |
| **Stakeholder Roles** | Job titles or functional roles involved (use roles, not just individual names). |
| **Governance Constraints** | Compliance, legal, security, or executive sign-off requirements. |
| **Pain Points** | Current bottlenecks, dropped handoffs, or contested approvals. |

**Sample JSON Payload (`input.json`):**
```json
{
  "Deliverables or Decisions List": "<Key tasks, workstreams, or recurring decisions r>",
  "Stakeholder Roles": "<Job titles or functional roles involved (use rol>",
  "Governance Constraints": "<Compliance, legal, security, or executive sign-o>",
  "Pain Points": "<Current bottlenecks, dropped handoffs, or contes>"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Inventory Key Activities and Decisions
  - List 10-20 concrete deliverables or recurring decisions as matrix rows, grouped by phase or workstream.
  - Separate binary execution tasks (suited for RACI) from multi-party governance decisions (suited for RAPID).

### Step 2: Map Functional Roles Across Columns
  - List functional roles across columns so the matrix survives individual role changes.
  - Keep the column count focused (5-9 core roles) to avoid bloated matrices.

### Step 3: Assign RACI or RAPID Letters with Strict Validation
  - For RACI rows: assign exactly one 'A', at least one 'R', and intentional 'C' and 'I' designations.
  - For RAPID rows: assign Recommend (R), Agree (A - veto power only where mandatory), Perform (P), Input (I), and exactly one Decide (D).

### Step 4: Run Horizontal and Vertical Sanity Checks
  - Check rows horizontally for missing 'A's, multiple 'A's, or excessive 'C's that cause consensus gridlock.
  - Check columns vertically to spot single-person bottlenecks overloaded with 'A' and 'R' assignments.

### Step 5: Publish and Operationalize the Matrix
  - Review contested cells in a 30-minute alignment session with role leads to resolve disagreements upfront.
  - Link the finalized matrix in the project charter and set an SLA for 'C' and 'A' response times.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- RACI Row Invariant: Count(A) == 1 AND Count(R) >= 1.
- RAPID Row Invariant: Count(D) == 1; use 'A' (Agree) sparingly, reserved strictly for legal, safety, or compliance vetoes.
- Consulted SLA Rule: if a Consulted ('C') stakeholder does not respond within 48 business hours, 'R' and 'A' proceed.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Assigning 'A' to two co-owners or a committee, which guarantees diffused accountability when things slip.
- [!] Marking every stakeholder as 'C' out of politeness, turning simple tasks into multi-week consensus cycles.
- [!] Confusing 'R' (does the work) with 'A' (owns the outcome and signs off) on executive rows.

### Verification Checklist
- [ ] Validated RACI matrix for core project deliverables with zero rule violations.
- [ ] RAPID decision table for high-impact governance or architectural choices.
- [ ] Response SLA and escalation path for stalled 'C' or 'A' reviews.
- [ ] Stakeholder sign-off confirming role understanding.

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/prj-raci-decision-rights-matrix.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\prj-raci-decision-rights-matrix` (Windows) or `~/.gemini/config/plugins/prj-raci-decision-rights-matrix` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/prj-raci-decision-rights-matrix/` into `.agents/skills/prj-raci-decision-rights-matrix` or `.claude/skills/prj-raci-decision-rights-matrix`.

### Repository Layout / Cấu trúc tệp
```text
prj-raci-decision-rights-matrix/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/prj-raci-decision-rights-matrix/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
