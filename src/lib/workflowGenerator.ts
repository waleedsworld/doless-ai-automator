/**
 * workflowGenerator.ts
 *
 * A fully client-side automation-workflow engine for the DoLessWork
 * "Smart Task Automation Generator". It reads a natural-language task
 * description and produces a structured, editable automation workflow:
 * a trigger, an ordered list of action steps (each mapped to a likely
 * integration), any branching conditions, and an ROI estimate.
 *
 * Everything here is deterministic and dependency-free so the tool works
 * offline and produces the same workflow for the same input. No backend
 * or API key required.
 */

export type StepKind = "trigger" | "action" | "condition";

/** Lucide icon name used to render the step. */
export type IconName =
  | "Clock"
  | "CalendarClock"
  | "Zap"
  | "MousePointerClick"
  | "Mail"
  | "MessageSquare"
  | "Table"
  | "Calendar"
  | "FileText"
  | "Database"
  | "Users"
  | "CreditCard"
  | "Share2"
  | "Bell"
  | "Filter"
  | "GitBranch"
  | "Download"
  | "Upload"
  | "RefreshCw"
  | "Search"
  | "Sparkles"
  | "CheckCircle";

export interface WorkflowStep {
  id: string;
  kind: StepKind;
  /** Short imperative label, e.g. "Send email". */
  title: string;
  /** One-sentence explanation of what this step does. */
  description: string;
  /** Detected integration / app this step touches, if any. */
  integration?: string;
  icon: IconName;
}

export interface WorkflowEstimate {
  /** Estimated minutes to do this task manually, once. */
  manualMinutesPerRun: number;
  /** How many times this runs in a month, based on detected cadence. */
  runsPerMonth: number;
  /** Hours saved per month once automated (rounded to 1 decimal). */
  hoursSavedPerMonth: number;
  /** Human label for the cadence, e.g. "Weekly". */
  cadenceLabel: string;
  /** Estimated reduction in human error, as a percentage 0-100. */
  errorReductionPct: number;
  /** Rough complexity bucket. */
  complexity: "Simple" | "Moderate" | "Advanced";
}

export interface GeneratedWorkflow {
  /** A generated human-friendly workflow name. */
  name: string;
  steps: WorkflowStep[];
  /** Distinct integrations detected across the whole workflow. */
  integrations: string[];
  estimate: WorkflowEstimate;
  /** The original description, kept for export. */
  source: string;
}

interface IntegrationDef {
  name: string;
  icon: IconName;
  keywords: string[];
}

/** Keyword → integration mapping. Order matters: earlier = higher priority. */
const INTEGRATIONS: IntegrationDef[] = [
  { name: "Email", icon: "Mail", keywords: ["email", "newsletter", "inbox", "gmail", "outlook", "e-mail", "mail"] },
  { name: "Slack", icon: "MessageSquare", keywords: ["slack", "teams", "discord", "chat", "message channel", "dm"] },
  { name: "Spreadsheet", icon: "Table", keywords: ["spreadsheet", "sheet", "excel", "google sheets", "csv", "row", "column"] },
  { name: "Calendar", icon: "Calendar", keywords: ["calendar", "appointment", "meeting", "event", "schedule a call", "booking"] },
  { name: "CRM", icon: "Users", keywords: ["crm", "salesforce", "hubspot", "lead", "contact", "customer record", "pipeline", "subscriber", "segment"] },
  { name: "Payments", icon: "CreditCard", keywords: ["invoice", "payment", "stripe", "billing", "receipt", "charge"] },
  { name: "Social Media", icon: "Share2", keywords: ["social media", "twitter", "linkedin", "instagram", "facebook", "post", "tweet"] },
  { name: "Documents", icon: "FileText", keywords: ["document", "pdf", "file", "report", "invoice pdf", "contract", "template"] },
  { name: "Database", icon: "Database", keywords: ["database", "airtable", "notion", "record", "sql", "table row"] },
];

interface ActionDef {
  /** Canonical verb. */
  verb: string;
  icon: IconName;
  title: string;
  /** Synonyms/related tokens that map to this action. */
  keywords: string[];
  /** Template for the description; {obj} is the detected object phrase. */
  template: (obj: string) => string;
}

/** Action verb library. Detected in the order steps appear in the text. */
const ACTIONS: ActionDef[] = [
  { verb: "collect", icon: "Download", title: "Collect data", keywords: ["collect", "gather", "pull", "fetch", "scrape", "retrieve", "import"], template: (o) => `Automatically collect ${o || "the required data"} from the configured sources.` },
  { verb: "extract", icon: "Search", title: "Extract information", keywords: ["extract", "parse", "read", "detect", "identify", "capture"], template: (o) => `Extract ${o || "the relevant fields"} and structure them for the next step.` },
  { verb: "format", icon: "Sparkles", title: "Format content", keywords: ["format", "template", "compose", "design", "build", "assemble", "generate"], template: (o) => `Format ${o || "the content"} into a consistent, ready-to-use layout.` },
  { verb: "personalize", icon: "Sparkles", title: "Personalize", keywords: ["personalize", "customize", "tailor", "personalized", "subject line"], template: (o) => `Personalize ${o || "each item"} for the recipient or segment.` },
  { verb: "update", icon: "RefreshCw", title: "Update records", keywords: ["update", "sync", "save", "store", "log", "record", "write", "append", "add to"], template: (o) => `Update ${o || "the records"} so downstream systems stay in sync.` },
  { verb: "organize", icon: "Filter", title: "Organize / sort", keywords: ["organize", "sort", "categorize", "classify", "file", "tag", "group"], template: (o) => `Organize ${o || "the items"} into the correct place automatically.` },
  { verb: "schedule", icon: "CalendarClock", title: "Schedule", keywords: ["schedule", "queue", "plan", "book", "time zone", "timezone"], template: (o) => `Schedule ${o || "the delivery"} at the optimal time.` },
  { verb: "notify", icon: "Bell", title: "Notify", keywords: ["notify", "alert", "remind", "ping", "flag"], template: (o) => `Send a notification about ${o || "the result"} to the right people.` },
  { verb: "send", icon: "Upload", title: "Send / deliver", keywords: ["send", "deliver", "email out", "publish", "post", "dispatch", "share", "distribute", "reply", "respond"], template: (o) => `Send ${o || "the finished output"} to its destination.` },
  { verb: "approve", icon: "CheckCircle", title: "Request approval", keywords: ["approve", "approval", "review", "sign off", "confirm"], template: (o) => `Route ${o || "the item"} for approval before it proceeds.` },
  { verb: "backup", icon: "Database", title: "Back up", keywords: ["backup", "back up", "archive", "snapshot"], template: (o) => `Back up ${o || "the data"} to secure storage.` },
];

const CONDITION_MARKERS = [
  "based on",
  "depending on",
  "if ",
  "when ",
  "whenever ",
  "unless",
  "in case",
  "according to",
  "for different",
  "for each",
];

const SCHEDULE_MARKERS: { re: RegExp; label: string; runsPerMonth: number }[] = [
  { re: /\b(every\s+hour|hourly)\b/i, label: "Hourly", runsPerMonth: 720 },
  { re: /\b(daily|every\s+day|each\s+day|every\s+morning|nightly)\b/i, label: "Daily", runsPerMonth: 30 },
  { re: /\b(weekly|every\s+week|each\s+week)\b/i, label: "Weekly", runsPerMonth: 4 },
  { re: /\b(bi-?weekly|every\s+two\s+weeks|fortnightly)\b/i, label: "Every 2 weeks", runsPerMonth: 2 },
  { re: /\b(monthly|every\s+month|each\s+month)\b/i, label: "Monthly", runsPerMonth: 1 },
  { re: /\b(quarterly)\b/i, label: "Quarterly", runsPerMonth: 0.33 },
];

const EVENT_MARKERS = [
  { re: /\b(new|incoming|receiv\w*)\s+(email|message|order|lead|form|submission|request|invoice)/i, label: "On new item" },
  { re: /\b(when|whenever)\b/i, label: "On event" },
  { re: /\b(form\s+(is\s+)?submitted|someone\s+signs?\s+up|a\s+customer)/i, label: "On event" },
];

let idCounter = 0;
const nextId = () => `step-${++idCounter}`;

function titleCase(s: string): string {
  return s.replace(/\b\w/g, (c) => c.toUpperCase());
}

/** Find the object phrase that follows a verb occurrence in a clause. */
function objectAfter(clause: string, keyword: string): string {
  const idx = clause.toLowerCase().indexOf(keyword.toLowerCase());
  if (idx === -1) return "";
  let rest = clause.slice(idx + keyword.length).trim();
  // Trim leading filler words.
  rest = rest.replace(/^(the|a|an|my|our|your|it|them|into|to|from|for|up)\b\s*/i, "");
  // Keep it short: up to ~7 words, stop at strong punctuation.
  const words = rest.split(/[,.;:]|\band\b|\bthen\b|\bto\b/i)[0].trim().split(/\s+/).slice(0, 7);
  return words.join(" ").replace(/[^\w\s/-]/g, "").trim();
}

function detectIntegrationsIn(text: string): IntegrationDef[] {
  const lower = text.toLowerCase();
  const found: IntegrationDef[] = [];
  for (const def of INTEGRATIONS) {
    if (def.keywords.some((k) => lower.includes(k))) found.push(def);
  }
  return found;
}

function detectTrigger(text: string): WorkflowStep {
  for (const s of SCHEDULE_MARKERS) {
    if (s.re.test(text)) {
      return {
        id: nextId(),
        kind: "trigger",
        title: `${s.label} trigger`,
        description: `This workflow runs automatically on a ${s.label.toLowerCase()} basis — no manual start needed.`,
        icon: "CalendarClock",
      };
    }
  }
  for (const e of EVENT_MARKERS) {
    if (e.re.test(text)) {
      return {
        id: nextId(),
        kind: "trigger",
        title: "Event trigger",
        description: "This workflow starts the moment the triggering event happens (e.g. a new item arrives).",
        icon: "Zap",
      };
    }
  }
  return {
    id: nextId(),
    kind: "trigger",
    title: "Manual / on-demand trigger",
    description: "Run this workflow on demand with a single click, or wire it to any trigger later.",
    icon: "MousePointerClick",
  };
}

/**
 * Split a description into ordered action clauses. We break on commas,
 * semicolons, "and", "then", and sentence boundaries, keeping order.
 */
function splitClauses(text: string): string[] {
  return text
    .split(/[,.;\n]|\bthen\b|\band\b/i)
    .map((c) => c.trim())
    .filter((c) => c.length > 2);
}

function detectSteps(text: string): { steps: WorkflowStep[]; conditions: WorkflowStep[] } {
  const clauses = splitClauses(text);
  const steps: WorkflowStep[] = [];
  const conditions: WorkflowStep[] = [];
  const usedVerbs = new Set<string>();

  for (const clause of clauses) {
    const lower = clause.toLowerCase();

    // Condition detection (does not consume the clause as an action).
    const marker = CONDITION_MARKERS.find((m) => lower.includes(m));
    if (marker) {
      const obj = objectAfter(clause, marker.trim());
      conditions.push({
        id: nextId(),
        kind: "condition",
        title: "Branch on condition",
        description: `Take different paths ${marker.trim()} ${obj || "the incoming data"} — e.g. route by segment, type, or status.`,
        icon: "GitBranch",
      });
    }

    // Action detection: first matching verb in this clause wins for the clause,
    // but a clause can contain more than one distinct action verb.
    for (const action of ACTIONS) {
      const hit = action.keywords.find((k) => lower.includes(k));
      if (!hit) continue;
      // Avoid duplicating the same canonical action back-to-back.
      const dedupeKey = `${action.verb}`;
      if (usedVerbs.has(dedupeKey) && steps.length > 0 && steps[steps.length - 1].title === action.title) continue;
      usedVerbs.add(dedupeKey);

      const obj = objectAfter(clause, hit);
      const integ = detectIntegrationsIn(clause)[0];
      steps.push({
        id: nextId(),
        kind: "action",
        title: action.title,
        description: action.template(obj),
        integration: integ?.name,
        icon: integ ? integ.icon : action.icon,
      });
      break; // one primary action per clause keeps the flow readable
    }
  }

  return { steps, conditions };
}

function buildName(text: string, integrations: string[]): string {
  const lower = text.toLowerCase();
  if (lower.includes("newsletter")) return "Newsletter Automation";
  if (lower.includes("invoice")) return "Invoice Processing Workflow";
  if (lower.includes("onboard")) return "Customer Onboarding Flow";
  if (lower.includes("report")) return "Automated Report Pipeline";
  if (lower.includes("social") || lower.includes("post")) return "Social Publishing Workflow";
  if (lower.includes("lead")) return "Lead Nurture Automation";
  if (lower.includes("backup") || lower.includes("archive")) return "Backup & Archive Routine";
  if (integrations.length) return `${integrations[0]} Automation Workflow`;
  return "Custom Automation Workflow";
}

function estimateROI(
  actionSteps: number,
  conditionCount: number,
  cadence: { label: string; runsPerMonth: number }
): WorkflowEstimate {
  // Heuristic: each manual step is ~4 minutes of hands-on work, plus 2 min
  // of context-switching overhead per run.
  const manualMinutesPerRun = Math.max(5, actionSteps * 4 + 2 + conditionCount * 2);
  const hoursSavedPerMonth =
    Math.round(((manualMinutesPerRun * cadence.runsPerMonth) / 60) * 10) / 10;

  // More deterministic steps => bigger error-reduction win, capped at 96%.
  const errorReductionPct = Math.min(96, 55 + actionSteps * 6 + conditionCount * 3);

  const totalNodes = actionSteps + conditionCount;
  const complexity: WorkflowEstimate["complexity"] =
    totalNodes <= 3 ? "Simple" : totalNodes <= 6 ? "Moderate" : "Advanced";

  return {
    manualMinutesPerRun,
    runsPerMonth: cadence.runsPerMonth,
    hoursSavedPerMonth,
    cadenceLabel: cadence.label,
    errorReductionPct,
    complexity,
  };
}

function detectCadence(text: string): { label: string; runsPerMonth: number } {
  for (const s of SCHEDULE_MARKERS) {
    if (s.re.test(text)) return { label: s.label, runsPerMonth: s.runsPerMonth };
  }
  for (const e of EVENT_MARKERS) {
    if (e.re.test(text)) return { label: "Per event (~20/mo est.)", runsPerMonth: 20 };
  }
  return { label: "On demand (~8/mo est.)", runsPerMonth: 8 };
}

/**
 * Main entry point. Turns a natural-language task description into a
 * structured automation workflow. Returns null-safe defaults for empty input.
 */
export function generateWorkflow(description: string): GeneratedWorkflow {
  idCounter = 0;
  const source = description.trim();

  const integrationsDefs = detectIntegrationsIn(source);
  const integrations = Array.from(new Set(integrationsDefs.map((i) => i.name)));

  const trigger = detectTrigger(source);
  const { steps: actionSteps, conditions } = detectSteps(source);

  // If we somehow found no actions, synthesize a sensible generic one so the
  // user always gets a usable workflow.
  if (actionSteps.length === 0 && source.length > 0) {
    actionSteps.push({
      id: nextId(),
      kind: "action",
      title: "Run task",
      description: `Automate: "${source.slice(0, 90)}${source.length > 90 ? "…" : ""}".`,
      icon: "Zap",
    });
  }

  // Weave conditions in after the first action for a natural read.
  const orderedSteps: WorkflowStep[] = [trigger];
  actionSteps.forEach((step, i) => {
    orderedSteps.push(step);
    if (i === 0 && conditions.length) orderedSteps.push(...conditions);
  });
  // Always end on a confirmation step.
  orderedSteps.push({
    id: nextId(),
    kind: "action",
    title: "Log & confirm",
    description: "Record the run, capture the outcome, and confirm completion for full auditability.",
    icon: "CheckCircle",
  });

  const cadence = detectCadence(source);
  const estimate = estimateROI(actionSteps.length + 1, conditions.length, cadence);
  const name = buildName(source, integrations);

  return { name, steps: orderedSteps, integrations, estimate, source };
}

/** Serialize a workflow to a portable JSON automation spec. */
export function workflowToJSON(wf: GeneratedWorkflow): string {
  const spec = {
    name: wf.name,
    generatedBy: "DoLessWork Smart Task Automation Generator",
    version: 1,
    trigger: wf.steps.find((s) => s.kind === "trigger")?.title ?? "manual",
    integrations: wf.integrations,
    steps: wf.steps.map((s, i) => ({
      order: i + 1,
      kind: s.kind,
      action: s.title,
      description: s.description,
      integration: s.integration ?? null,
    })),
    estimate: wf.estimate,
    source: wf.source,
  };
  return JSON.stringify(spec, null, 2);
}
