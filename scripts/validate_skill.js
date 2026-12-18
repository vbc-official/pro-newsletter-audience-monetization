#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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
