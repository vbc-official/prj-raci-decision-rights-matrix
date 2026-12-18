#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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
