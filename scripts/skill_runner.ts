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

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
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
