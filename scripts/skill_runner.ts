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
