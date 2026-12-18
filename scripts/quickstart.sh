#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="494"
SKILL_SLUG="pro-newsletter-audience-monetization"
REPO_URL="https://github.com/vbc-official/pro-newsletter-audience-monetization.git"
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
  printf '  - %s: %s\n' "Niche & Ideal Reader" "Topic focus, target reader persona, and publishing frequency (weekly, bi-weekly)."
  printf '  - %s: %s\n' "Current Scale & Platform" "Subscriber count, ESP (Substack, Beehiiv, ConvertKit/Kit, Ghost), and current open/click rates."
  printf '  - %s: %s\n' "Writing Capacity" "Weekly hours available for research, drafting, and promotion."
  printf '  - %s: %s\n' "Monetization Path" "Preferred revenue model (sponsorships, paid subscriptions, digital products, or B2B consulting leads)."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Newsletter positioning statement & modular 3-part issue template."
  printf '%s\n' "2. [ ] Day-0 Welcome Email script and lead-magnet concept."
  printf '%s\n' "3. [ ] Weekly organic growth & cross-promotion playbook."
  printf '%s\n' "4. [ ] Deliverability/hygiene checklist and 1-page Sponsor Media Kit outline."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --playbook)
    printf 'Workflow Playbook for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. Sharpen Positioning & Modular Issue Template"
  printf '   - %s\n' "Write a 1-sentence value proposition: 'Every [Day], [X,000] [Professionals] read [Name] for [Specific Benefit] in [N minutes].'"
  printf '   - %s\n' "Design a repeatable 3-section issue structure (e.g., 1 Deep Dive + 3 Curated Links + 1 Actionable Tool/Prompt)."
  printf '%s\n' "2. Build the Welcome Sequence & Lead Magnet"
  printf '   - %s\n' "Create a 1-email immediate welcome note asking a 1-line reply question to boost primary-inbox placement."
  printf '   - %s\n' "Offer one focused lead magnet (checklist, template, or starter guide) on your signup page."
  printf '%s\n' "3. Install Organic Growth & Cross-Promotion Loops"
  printf '   - %s\n' "Set up 2-3 weekly distribution habits: social thread teasers from each issue, newsletter cross-promotions/swaps, and referral milestones."
  printf '   - %s\n' "Add a clean signup CTA in bios, article footers, and podcast/talk appearances."
  printf '%s\n' "4. Maintain Deliverability & List Hygiene"
  printf '   - %s\n' "Verify SPF, DKIM, and DMARC records on your sending domain."
  printf '   - %s\n' "Run a quarterly re-engagement sequence and prune cold subscribers who haven't opened in 90-180 days."
  printf '%s\n' "5. Structure Monetization & Sponsor Media Kit"
  printf '   - %s\n' "Select primary monetization: high-ticket B2B sponsorships (viable at 2k+ targeted readers), paid tier, or product funnel."
  printf '   - %s\n' "Create a 1-page Sponsor Media Kit showing audience demographics, open/click rates, and ad slot pricing."
    printf '\nRules & Guardrails:\n'
  printf '  * %s\n' "Welcome Reply Rule: Asking new subscribers 'What is your #1 challenge with [Topic]?' in Email #1 trains inbox providers and gives endless topic ideas."
  printf '  * %s\n' "Sponsor CPM Benchmark: Niche B2B newsletters often command $40-$100+ CPM (or flat slot rates) once targeted engagement is proven."
  printf '  * %s\n' "80/20 Value Ratio: Keep >=80% of every issue pure reader value before any promotional CTA."
    ;;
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
