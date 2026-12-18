#!/usr/bin/env python3
"""Python runner and input validator for pro-newsletter-audience-monetization."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "494",
  "slug": "pro-newsletter-audience-monetization",
  "title": "Growing and Monetizing Independent Newsletters Sustainably",
  "description": "Designs a sustainable independent newsletter strategy covering niche positioning, repeatable editorial formats, organic growth loops, deliverability hygiene, and ethical monetization.",
  "category": "Career, Productivity & Creator",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Niche & Ideal Reader",
      "detail": "Topic focus, target reader persona, and publishing frequency (weekly, bi-weekly)."
    },
    {
      "field": "Current Scale & Platform",
      "detail": "Subscriber count, ESP (Substack, Beehiiv, ConvertKit/Kit, Ghost), and current open/click rates."
    },
    {
      "field": "Writing Capacity",
      "detail": "Weekly hours available for research, drafting, and promotion."
    },
    {
      "field": "Monetization Path",
      "detail": "Preferred revenue model (sponsorships, paid subscriptions, digital products, or B2B consulting leads)."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Sharpen Positioning & Modular Issue Template",
      "actions": [
        "Write a 1-sentence value proposition: 'Every [Day], [X,000] [Professionals] read [Name] for [Specific Benefit] in [N minutes].'",
        "Design a repeatable 3-section issue structure (e.g., 1 Deep Dive + 3 Curated Links + 1 Actionable Tool/Prompt)."
      ]
    },
    {
      "stepTitle": "Build the Welcome Sequence & Lead Magnet",
      "actions": [
        "Create a 1-email immediate welcome note asking a 1-line reply question to boost primary-inbox placement.",
        "Offer one focused lead magnet (checklist, template, or starter guide) on your signup page."
      ]
    },
    {
      "stepTitle": "Install Organic Growth & Cross-Promotion Loops",
      "actions": [
        "Set up 2-3 weekly distribution habits: social thread teasers from each issue, newsletter cross-promotions/swaps, and referral milestones.",
        "Add a clean signup CTA in bios, article footers, and podcast/talk appearances."
      ]
    },
    {
      "stepTitle": "Maintain Deliverability & List Hygiene",
      "actions": [
        "Verify SPF, DKIM, and DMARC records on your sending domain.",
        "Run a quarterly re-engagement sequence and prune cold subscribers who haven't opened in 90-180 days."
      ]
    },
    {
      "stepTitle": "Structure Monetization & Sponsor Media Kit",
      "actions": [
        "Select primary monetization: high-ticket B2B sponsorships (viable at 2k+ targeted readers), paid tier, or product funnel.",
        "Create a 1-page Sponsor Media Kit showing audience demographics, open/click rates, and ad slot pricing."
      ]
    }
  ],
  "rules": [
    "Welcome Reply Rule: Asking new subscribers 'What is your #1 challenge with [Topic]?' in Email #1 trains inbox providers and gives endless topic ideas.",
    "Sponsor CPM Benchmark: Niche B2B newsletters often command $40-$100+ CPM (or flat slot rates) once targeted engagement is proven.",
    "80/20 Value Ratio: Keep >=80% of every issue pure reader value before any promotional CTA."
  ],
  "pitfalls": [
    "Writing 3,000-word essays every week with no structure, leading to missed issues and burnout.",
    "Never pruning dead subscribers, causing open rates to tank and emails to land in Promotions/Spam.",
    "Accepting irrelevant sponsors just for quick cash, triggering mass unsubscribes.",
    "Sending from a free `@gmail.com` address instead of an authenticated custom domain."
  ],
  "checklist": [
    "Newsletter positioning statement & modular 3-part issue template.",
    "Day-0 Welcome Email script and lead-magnet concept.",
    "Weekly organic growth & cross-promotion playbook.",
    "Deliverability/hygiene checklist and 1-page Sponsor Media Kit outline."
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
