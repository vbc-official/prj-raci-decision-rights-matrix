#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="427"
SKILL_SLUG="prj-raci-decision-rights-matrix"
REPO_URL="https://github.com/vbc-official/prj-raci-decision-rights-matrix.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Deliverables or Decisions List" "Key tasks, workstreams, or recurring decisions requiring role clarity."
  printf '  - %s: %s\n' "Stakeholder Roles" "Job titles or functional roles involved (use roles, not just individual names)."
  printf '  - %s: %s\n' "Governance Constraints" "Compliance, legal, security, or executive sign-off requirements."
  printf '  - %s: %s\n' "Pain Points" "Current bottlenecks, dropped handoffs, or contested approvals."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Validated RACI matrix for core project deliverables with zero rule violations."
  printf '%s\n' "2. [ ] RAPID decision table for high-impact governance or architectural choices."
  printf '%s\n' "3. [ ] Response SLA and escalation path for stalled 'C' or 'A' reviews."
  printf '%s\n' "4. [ ] Stakeholder sign-off confirming role understanding."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
