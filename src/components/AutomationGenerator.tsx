import { useMemo, useRef, useState } from "react";
import {
  generateWorkflow,
  workflowToJSON,
  type GeneratedWorkflow,
  type IconName,
} from "@/lib/workflowGenerator";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import {
  Zap,
  Clock,
  CalendarClock,
  MousePointerClick,
  Mail,
  MessageSquare,
  Table,
  Calendar,
  FileText,
  Database,
  Users,
  CreditCard,
  Share2,
  Bell,
  Filter,
  GitBranch,
  Download,
  Upload,
  RefreshCw,
  Search,
  Sparkles,
  CheckCircle,
  Copy,
  FileJson,
  Wand2,
  TrendingUp,
  ShieldCheck,
  Layers,
} from "lucide-react";

const ICONS: Record<IconName, React.ComponentType<{ className?: string }>> = {
  Clock,
  CalendarClock,
  Zap,
  MousePointerClick,
  Mail,
  MessageSquare,
  Table,
  Calendar,
  FileText,
  Database,
  Users,
  CreditCard,
  Share2,
  Bell,
  Filter,
  GitBranch,
  Download,
  Upload,
  RefreshCw,
  Search,
  Sparkles,
  CheckCircle,
};

const EXAMPLES: { label: string; text: string }[] = [
  {
    label: "Newsletter",
    text: "Every week, collect content from various sources, format it into our email template, add personalized subject lines, and schedule sends to different subscriber segments based on their time zones.",
  },
  {
    label: "Invoices",
    text: "Whenever a new invoice arrives by email, extract the amount and due date, save it to our spreadsheet, notify the finance channel in Slack, and route it for approval before payment.",
  },
  {
    label: "Onboarding",
    text: "When a customer signs up, send a welcome email, create a record in the CRM, schedule a kickoff meeting on the calendar, and post a message to the team channel.",
  },
];

function kindStyles(kind: string) {
  switch (kind) {
    case "trigger":
      return { ring: "border-primary", chip: "bg-primary/10 text-primary", dot: "bg-primary" };
    case "condition":
      return { ring: "border-amber-400", chip: "bg-amber-400/10 text-amber-600 dark:text-amber-400", dot: "bg-amber-400" };
    default:
      return { ring: "border-border", chip: "bg-muted text-muted-foreground", dot: "bg-foreground/60" };
  }
}

export const AutomationGenerator = () => {
  const [input, setInput] = useState(EXAMPLES[0].text);
  const [isProcessing, setIsProcessing] = useState(false);
  const [workflow, setWorkflow] = useState<GeneratedWorkflow | null>(null);
  const { toast } = useToast();
  const resultRef = useRef<HTMLDivElement>(null);

  const handleGenerate = () => {
    if (!input.trim()) {
      toast({ title: "Describe a task first", description: "Tell us what you want to automate." });
      return;
    }
    setIsProcessing(true);
    setWorkflow(null);
    // Small delay so the "analyzing" state is visible; the work is instant.
    window.setTimeout(() => {
      const wf = generateWorkflow(input);
      setWorkflow(wf);
      setIsProcessing(false);
      window.setTimeout(() => resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
    }, 550);
  };

  const json = useMemo(() => (workflow ? workflowToJSON(workflow) : ""), [workflow]);

  const handleCopy = async () => {
    if (!json) return;
    try {
      await navigator.clipboard.writeText(json);
      toast({ title: "Copied", description: "Workflow JSON copied to clipboard." });
    } catch {
      toast({ title: "Copy failed", description: "Your browser blocked clipboard access." });
    }
  };

  const handleDownload = () => {
    if (!workflow) return;
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const slug = workflow.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    a.href = url;
    a.download = `${slug || "workflow"}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    toast({ title: "Downloaded", description: `${a.download} saved.` });
  };

  return (
    <div className="space-y-8">
      {/* Input card */}
      <div className="bg-card border rounded-lg shadow-soft p-6 md:p-8">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-9 h-9 bg-primary rounded-lg flex items-center justify-center">
            <Wand2 className="w-4 h-4 text-primary-foreground" />
          </div>
          <div>
            <h3 className="text-lg font-semibold leading-tight">Smart Task Automation Generator</h3>
            <p className="text-xs text-muted-foreground">Describe a repetitive task — get a runnable workflow.</p>
          </div>
        </div>

        <label htmlFor="task-input" className="text-sm font-medium text-foreground block mb-2">
          Task Description
        </label>
        <Textarea
          id="task-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="e.g. Every Monday, pull new leads from the form, add them to the CRM, and send a personalized welcome email…"
          className="min-h-[130px] text-sm resize-y"
        />

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="text-xs text-muted-foreground mr-1">Try:</span>
          {EXAMPLES.map((ex) => (
            <button
              key={ex.label}
              type="button"
              onClick={() => setInput(ex.text)}
              className="text-xs px-2.5 py-1 rounded-full border border-border text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors"
            >
              {ex.label}
            </button>
          ))}
        </div>

        <Button
          onClick={handleGenerate}
          disabled={isProcessing}
          className="w-full mt-5 bg-primary hover:bg-primary/90 text-primary-foreground"
          size="lg"
        >
          {isProcessing ? (
            <>
              <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
              Analyzing task…
            </>
          ) : (
            <>
              <Zap className="w-4 h-4 mr-2" />
              Generate Automation
            </>
          )}
        </Button>
      </div>

      {/* Result */}
      {workflow && (
        <div ref={resultRef} className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
          {/* Header + ROI */}
          <div className="bg-card border rounded-lg shadow-soft p-6 md:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Sparkles className="w-4 h-4 text-primary" />
                  <span className="text-xs font-medium uppercase tracking-wide text-primary">Generated workflow</span>
                </div>
                <h3 className="text-2xl font-bold text-foreground">{workflow.name}</h3>
                <div className="flex flex-wrap gap-2 mt-3">
                  <Badge variant="secondary" className="gap-1">
                    <Layers className="w-3 h-3" /> {workflow.estimate.complexity}
                  </Badge>
                  {workflow.integrations.map((i) => (
                    <Badge key={i} variant="outline">{i}</Badge>
                  ))}
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={handleCopy}>
                  <Copy className="w-4 h-4 mr-1.5" /> Copy JSON
                </Button>
                <Button variant="outline" size="sm" onClick={handleDownload}>
                  <FileJson className="w-4 h-4 mr-1.5" /> Download
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
              <Stat icon={<TrendingUp className="w-4 h-4" />} value={`${workflow.estimate.hoursSavedPerMonth}h`} label="Saved / month" />
              <Stat icon={<Clock className="w-4 h-4" />} value={`${workflow.estimate.manualMinutesPerRun}m`} label="Manual time / run" />
              <Stat icon={<CalendarClock className="w-4 h-4" />} value={workflow.estimate.cadenceLabel} label="Cadence" />
              <Stat icon={<ShieldCheck className="w-4 h-4" />} value={`${workflow.estimate.errorReductionPct}%`} label="Fewer errors" />
            </div>
          </div>

          {/* Steps flow */}
          <div className="bg-card border rounded-lg shadow-soft p-6 md:p-8">
            <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-6">
              Workflow steps ({workflow.steps.length})
            </h4>
            <ol className="relative">
              {workflow.steps.map((step, i) => {
                const Icon = ICONS[step.icon] ?? Zap;
                const s = kindStyles(step.kind);
                const isLast = i === workflow.steps.length - 1;
                return (
                  <li key={step.id} className="relative flex gap-4 pb-6 last:pb-0">
                    {!isLast && <span className="absolute left-[19px] top-11 bottom-0 w-px bg-border" aria-hidden />}
                    <div className={`relative z-10 w-10 h-10 rounded-full border-2 ${s.ring} bg-background flex items-center justify-center flex-shrink-0`}>
                      <Icon className="w-4 h-4 text-foreground" />
                    </div>
                    <div className="pt-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-semibold text-foreground">{step.title}</span>
                        <span className={`text-[10px] font-medium uppercase tracking-wide px-1.5 py-0.5 rounded ${s.chip}`}>
                          {step.kind}
                        </span>
                        {step.integration && (
                          <Badge variant="outline" className="text-[10px]">{step.integration}</Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">{step.description}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* JSON spec */}
          <details className="bg-card border rounded-lg shadow-soft overflow-hidden group">
            <summary className="cursor-pointer select-none px-6 py-4 flex items-center gap-2 text-sm font-medium text-foreground hover:bg-muted/40 transition-colors">
              <FileJson className="w-4 h-4 text-primary" />
              Portable automation spec (JSON)
              <span className="ml-auto text-xs text-muted-foreground">click to expand</span>
            </summary>
            <pre className="px-6 pb-6 pt-2 text-xs overflow-x-auto text-muted-foreground leading-relaxed">
              <code>{json}</code>
            </pre>
          </details>
        </div>
      )}
    </div>
  );
};

const Stat = ({ icon, value, label }: { icon: React.ReactNode; value: string; label: string }) => (
  <div className="rounded-lg border bg-background p-4">
    <div className="flex items-center gap-1.5 text-primary mb-1">{icon}</div>
    <div className="text-xl font-bold text-foreground truncate" title={value}>{value}</div>
    <div className="text-xs text-muted-foreground">{label}</div>
  </div>
);
