/**
 * Optional Bonus Module: Freelancing.
 *
 * Deliberately NOT part of MODULES / FOUNDATIONS / STAGES. Ticks are saved in
 * progress.bonus_freelance and write-ins in progress.bonus_freelance_notes
 * (never progress.checks / answers) so they cannot change module
 * scores, the Progress report, unlocks, or wipe detection.
 */
const GUIDE = "docs/view.html?doc=bonus-freelance.md";

function guide(anchor, label = "Guide") {
  return { href: `${GUIDE}#${anchor}`, label };
}

export const BONUS_FREELANCE = {
  id: "bonus_freelance",
  title: "Bonus Module: Freelancing",
  blurb:
    "Optional. Earn money and build experience on the side. It does not count toward your progress.",
  guides: [
    { href: GUIDE, label: "How To Freelance" },
    { href: "docs/view.html?doc=bonus-freelance-plan.md", label: "9-Week Plan" },
  ],
  /** Write-ins. Ids match the step item they tick and the
   *  <div class="bonus-line" data-note="..."> markers in bonus-freelance.md. */
  notes_title: "My freelance plan",
  notes: [
    { id: "why", label: "Why I want to freelance", placeholder: "e.g. I want extra income and more flexible hours" },
    { id: "niche", label: "My niche", placeholder: "e.g. Analytics for marketing teams" },
    { id: "pitch", label: "My pitch", placeholder: "e.g. I help small shops get more sales by building simple dashboards" },
  ],
  steps: [
    {
      id: "decide",
      title: "Step 1: Decide",
      cheer: "You know what you offer. Time to set up shop!",
      items: [
        { id: "why", label: "Write one line on why you want to freelance", doc: guide("why-freelance") },
        { id: "niche", label: "Pick a niche", doc: guide("pick-your-niche") },
        { id: "pitch", label: "Write your pitch: I help [who] get [result] by [what I do]", doc: guide("pick-your-niche") },
      ],
    },
    {
      id: "setup",
      title: "Step 2: Set up",
      cheer: "Your shop is ready. Now go find a client!",
      items: [
        { id: "platform", label: "Pick one platform to start (Fiverr is easiest)", doc: guide("where-to-get-jobs") },
        { id: "photo", label: "Add a friendly, clear photo", doc: guide("your-photo") },
        { id: "portfolio", label: "Put at least 1 project online and link it", doc: guide("your-portfolio") },
        { id: "listing", label: "Post your first gig, or finish your profile", doc: guide("your-listing") },
      ],
    },
    {
      id: "first",
      title: "Step 3: Get your first clients",
      cheer: "You are a paid freelancer. That is a big deal!",
      items: [
        { id: "apply", label: "Have 7 gigs live, or send 5 job applications", doc: guide("your-listing") },
        { id: "job1", label: "Finish your first paid job", doc: guide("get-your-first-ratings") },
        { id: "ratings", label: "Get your first 3 honest ratings", doc: guide("get-your-first-ratings") },
      ],
    },
    {
      id: "grow",
      title: "Step 4: Grow",
      cheer: "You have a real freelance business. Tell your mentor!",
      items: [
        { id: "per_project", label: "Charge per project, and track your real hourly rate", doc: guide("what-to-charge") },
        { id: "refresh", label: "Improve the gigs that work and drop the rest", doc: guide("win-more-jobs") },
        { id: "raise", label: "Raise your price", doc: guide("what-to-charge") },
      ],
    },
  ],
  client_title: "For every client",
  client_items: [
    { id: "client_listen", label: "Listened first and used their words", doc: guide("be-great-to-work-with") },
    { id: "client_flags", label: "Checked for haggler warning signs", doc: guide("avoid-hagglers") },
    { id: "client_because", label: "Gave a price with a \"because\"", doc: guide("give-a-reason") },
    { id: "client_extra", label: "Suggested one helpful extra, once", doc: guide("suggest-one-extra") },
    { id: "client_review", label: "Asked for an honest review", doc: guide("get-your-first-ratings") },
  ],
};

/** Starter gig ideas, shown only for the mentee's chosen Job Target(s). */
export const GIG_IDEAS = {
  da: ["Build a sales dashboard", "Clean up a messy spreadsheet"],
  ds: ["Find patterns in customer data", "Build a simple sales forecast"],
  mle: ["Sort images or text automatically", "Put a trained model online"],
  de: ["Collect data from websites or apps on a schedule", "Move spreadsheets into a database"],
  ai_research: ["Test which AI model works best for a task", "Turn a research paper into working code"],
};

export function bonus_freelance_stats(ticks) {
  const items = BONUS_FREELANCE.steps.flatMap((s) => s.items);
  return { done: items.filter((i) => ticks?.[i.id]).length, total: items.length };
}
