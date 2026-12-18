/**
 * Check-off steps in the Project Step-By-Step guide (public/docs/m2-steps.md).
 * Keep ids and roles in sync with the <div class="step-check"> markers there.
 * Empty roles = applies to every job type.
 */
export const PROJECT_STEPS_DOC = "m2-steps.md";
export const PROJECT_STEP_KEY_PREFIX = "guide_m2_steps_";

export const PROJECT_STEPS = [
  { id: "setup", mvp: "start", label: "Repo set up from cookiecutter and elliotastern invited", roles: [] },
  { id: "quick", mvp: "start", label: "Quick n dirty look at the data", roles: [] },
  { id: "mvp1_collect", mvp: "mvp1", label: "MVP 1 · Step 1: Data collected", roles: [] },
  { id: "mvp1_clean", mvp: "mvp1", label: "MVP 1 · Step 2: Data cleaned", roles: [] },
  { id: "mvp1_eda", mvp: "mvp1", label: "MVP 1 · Step 3: EDA done", roles: [] },
  { id: "mvp1_model", mvp: "mvp1", label: "MVP 1 · Step 4: Model built", roles: ["ds", "mle"] },
  { id: "mvp1_deploy", mvp: "mvp1", label: "MVP 1 · Step 5: Model deployed and documented", roles: ["ds", "mle"] },
  { id: "mvp2_collect", mvp: "mvp2", label: "MVP 2 · Step 1: Data collection leveled up", roles: ["da"] },
  { id: "mvp2_impl", mvp: "mvp2", label: "MVP 2 · Step 2: Implementation done", roles: ["de", "ds", "mle"] },
  { id: "mvp2_deploy", mvp: "mvp2", label: "MVP 2 · Step 3: Containerized", roles: ["mle"] },
  { id: "mvp2_market", mvp: "mvp2", label: "MVP 2 · Step 4: Shared on LinkedIn and resume", roles: [] },
  { id: "mvp3_collect", mvp: "mvp3", label: "MVP 3 · Step 1: Data collection & storage done", roles: [] },
  { id: "mvp3_impl", mvp: "mvp3", label: "MVP 3 · Step 2: Implementation done", roles: ["de", "mle"] },
  { id: "mvp3_deploy", mvp: "mvp3", label: "MVP 3 · Step 3: Deployment done", roles: ["da", "ds", "mle"] },
  { id: "mvp3_market", mvp: "mvp3", label: "MVP 3 · Step 4: Post, website and business report", roles: [] },
];

const ROLE_IDS = ["da", "de", "ds", "mle"];

/** Steps done for a mentee, filtered to their first Job Target (all steps if none). */
export function project_step_summary(checks, tracks) {
  const role = (tracks || []).find((t) => ROLE_IDS.includes(t)) || null;
  const list = PROJECT_STEPS.filter((s) => !role || !s.roles.length || s.roles.includes(role));
  const done = list.filter((s) => checks?.[PROJECT_STEP_KEY_PREFIX + s.id]);
  const next = list.find((s) => !checks?.[PROJECT_STEP_KEY_PREFIX + s.id]) || null;
  return { role, done: done.length, total: list.length, next: next?.label || "" };
}
