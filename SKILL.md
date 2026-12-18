---
name: prj-raci-decision-rights-matrix
description: >-
  Use when: Multiple teams are stepping on each other's toes or assuming someone else owns a critical deliverable. Builds unambiguous RACI execution matrices and RAPID decision-rights frameworks so cross-functional teams eliminate duplicated effort, decision bottlenecks, and accountability gaps. Produces: Validated RACI matrix for core project deliverables with zero rule violations. | Kích hoạt khi cần: Phân định quyền sở hữu bằng ma trận RACI và RAPID - Xây dựng ma trận thực thi RACI và khung quyền quyết định RAPID giúp các nhóm liên phòng ban xóa bỏ chồng chéo công việc, điểm nghẽn và khoảng trống trách nhiệm..
---

# Clarifying Ownership with RACI and RAPID Decision-Rights Matrices (Phân định quyền sở hữu bằng ma trận RACI và RAPID)

> **Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.
> **Category / Danh mục:** Operations, Projects & Leadership | **Repository:** `vbc-official/prj-raci-decision-rights-matrix`
> **VI Summary:** Xây dựng ma trận thực thi RACI và khung quyền quyết định RAPID giúp các nhóm liên phòng ban xóa bỏ chồng chéo công việc, điểm nghẽn và khoảng trống trách nhiệm.

## 1. When to Use / Khi nào kích hoạt
- Multiple teams are stepping on each other's toes or assuming someone else owns a critical deliverable.
- High-stakes strategic or architectural decisions stall because too many stakeholders claim veto power.
- Onboarding a new cross-functional program where execution roles and approval gates must be explicit.

## 2. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn
- Single Accountable Rule: every row in a RACI matrix must have exactly one 'A' (Accountable) owner who holds final sign-off.
- Separate execution (RACI) from high-stakes decision-making (RAPID) when approval chains are complex.
- Minimize Consulted ('C') roles to true subject-matter experts whose input changes the outcome; move everyone else to Informed ('I').

## 3. Required Inputs / Dữ liệu đầu vào
| Input Field | Requirement & Format |
| :--- | :--- |
| **Deliverables or Decisions List** | Key tasks, workstreams, or recurring decisions requiring role clarity. |
| **Stakeholder Roles** | Job titles or functional roles involved (use roles, not just individual names). |
| **Governance Constraints** | Compliance, legal, security, or executive sign-off requirements. |
| **Pain Points** | Current bottlenecks, dropped handoffs, or contested approvals. |

## 4. Step-by-Step Workflow / Quy trình thực hiện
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

## 5. Rules, Formulas & Guardrails / Quy tắc kiểm soát
- RACI Row Invariant: Count(A) == 1 AND Count(R) >= 1.
- RAPID Row Invariant: Count(D) == 1; use 'A' (Agree) sparingly, reserved strictly for legal, safety, or compliance vetoes.
- Consulted SLA Rule: if a Consulted ('C') stakeholder does not respond within 48 business hours, 'R' and 'A' proceed.

## 6. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu
### Common Pitfalls to Avoid
- [!] Assigning 'A' to two co-owners or a committee, which guarantees diffused accountability when things slip.
- [!] Marking every stakeholder as 'C' out of politeness, turning simple tasks into multi-week consensus cycles.
- [!] Confusing 'R' (does the work) with 'A' (owns the outcome and signs off) on executive rows.

### Verification Checklist
- [ ] Validated RACI matrix for core project deliverables with zero rule violations.
- [ ] RAPID decision table for high-impact governance or architectural choices.
- [ ] Response SLA and escalation path for stalled 'C' or 'A' reviews.
- [ ] Stakeholder sign-off confirming role understanding.
