#!/usr/bin/env python3
"""Python runner and input validator for prj-raci-decision-rights-matrix."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "427",
  "slug": "prj-raci-decision-rights-matrix",
  "title": "Clarifying Ownership with RACI and RAPID Decision-Rights Matrices",
  "description": "Builds unambiguous RACI execution matrices and RAPID decision-rights frameworks so cross-functional teams eliminate duplicated effort, decision bottlenecks, and accountability gaps.",
  "category": "Operations, Projects & Leadership",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Deliverables or Decisions List",
      "detail": "Key tasks, workstreams, or recurring decisions requiring role clarity."
    },
    {
      "field": "Stakeholder Roles",
      "detail": "Job titles or functional roles involved (use roles, not just individual names)."
    },
    {
      "field": "Governance Constraints",
      "detail": "Compliance, legal, security, or executive sign-off requirements."
    },
    {
      "field": "Pain Points",
      "detail": "Current bottlenecks, dropped handoffs, or contested approvals."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Inventory Key Activities and Decisions",
      "actions": [
        "List 10-20 concrete deliverables or recurring decisions as matrix rows, grouped by phase or workstream.",
        "Separate binary execution tasks (suited for RACI) from multi-party governance decisions (suited for RAPID)."
      ]
    },
    {
      "stepTitle": "Map Functional Roles Across Columns",
      "actions": [
        "List functional roles across columns so the matrix survives individual role changes.",
        "Keep the column count focused (5-9 core roles) to avoid bloated matrices."
      ]
    },
    {
      "stepTitle": "Assign RACI or RAPID Letters with Strict Validation",
      "actions": [
        "For RACI rows: assign exactly one 'A', at least one 'R', and intentional 'C' and 'I' designations.",
        "For RAPID rows: assign Recommend (R), Agree (A - veto power only where mandatory), Perform (P), Input (I), and exactly one Decide (D)."
      ]
    },
    {
      "stepTitle": "Run Horizontal and Vertical Sanity Checks",
      "actions": [
        "Check rows horizontally for missing 'A's, multiple 'A's, or excessive 'C's that cause consensus gridlock.",
        "Check columns vertically to spot single-person bottlenecks overloaded with 'A' and 'R' assignments."
      ]
    },
    {
      "stepTitle": "Publish and Operationalize the Matrix",
      "actions": [
        "Review contested cells in a 30-minute alignment session with role leads to resolve disagreements upfront.",
        "Link the finalized matrix in the project charter and set an SLA for 'C' and 'A' response times."
      ]
    }
  ],
  "rules": [
    "RACI Row Invariant: Count(A) == 1 AND Count(R) >= 1.",
    "RAPID Row Invariant: Count(D) == 1; use 'A' (Agree) sparingly, reserved strictly for legal, safety, or compliance vetoes.",
    "Consulted SLA Rule: if a Consulted ('C') stakeholder does not respond within 48 business hours, 'R' and 'A' proceed."
  ],
  "pitfalls": [
    "Assigning 'A' to two co-owners or a committee, which guarantees diffused accountability when things slip.",
    "Marking every stakeholder as 'C' out of politeness, turning simple tasks into multi-week consensus cycles.",
    "Confusing 'R' (does the work) with 'A' (owns the outcome and signs off) on executive rows."
  ],
  "checklist": [
    "Validated RACI matrix for core project deliverables with zero rule violations.",
    "RAPID decision table for high-impact governance or architectural choices.",
    "Response SLA and escalation path for stalled 'C' or 'A' reviews.",
    "Stakeholder sign-off confirming role understanding."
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
