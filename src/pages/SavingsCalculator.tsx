import { useMemo, useState } from "react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { useCountUp } from "@/hooks/use-count-up";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
} from "recharts";
import { Clock, DollarSign, CalendarDays, TrendingUp, Sparkles, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const WORK_HOURS_PER_YEAR = 1920; // ~40h/week * 48 working weeks

type Field = {
  key: "tasks" | "minutes" | "people" | "rate" | "coverage";
  label: string;
  min: number;
  max: number;
  step: number;
  suffix: string;
  help: string;
};

const FIELDS: Field[] = [
  { key: "tasks", label: "Repetitive tasks per person / week", min: 1, max: 200, step: 1, suffix: "tasks", help: "Copy-paste, data entry, report pulls, status updates…" },
  { key: "minutes", label: "Minutes each task takes", min: 1, max: 120, step: 1, suffix: "min", help: "Average hands-on time before automation." },
  { key: "people", label: "People doing this work", min: 1, max: 500, step: 1, suffix: "people", help: "Everyone on the team running these tasks." },
  { key: "rate", label: "Fully-loaded hourly cost", min: 10, max: 250, step: 5, suffix: "$/hr", help: "Salary + overhead per working hour." },
  { key: "coverage", label: "Automatable with DoLessWork", min: 10, max: 100, step: 5, suffix: "%", help: "Share of these tasks an agent can take over." },
];

const currency = (n: number) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

const number = (n: number) => Math.round(n).toLocaleString("en-US");

const SavingsCalculator = () => {
  const [values, setValues] = useState<Record<Field["key"], number>>({
    tasks: 25,
    minutes: 8,
    people: 5,
    rate: 55,
    coverage: 70,
  });

  const set = (key: Field["key"], v: number) =>
    setValues((prev) => ({ ...prev, [key]: v }));

  const result = useMemo(() => {
    const { tasks, minutes, people, rate, coverage } = values;
    const manualHoursPerWeek = (tasks * minutes * people) / 60;
    const savedFraction = coverage / 100;
    const hoursSavedWeek = manualHoursPerWeek * savedFraction;
    const hoursSavedYear = hoursSavedWeek * 48;
    const costSavedYear = hoursSavedYear * rate;
    const daysBackPerYear = hoursSavedYear / 8;
    const fteRegained = hoursSavedYear / WORK_HOURS_PER_YEAR;
    return {
      manualHoursPerWeek,
      hoursSavedWeek,
      hoursSavedYear,
      costSavedYear,
      daysBackPerYear,
      fteRegained,
    };
  }, [values]);

  // Cumulative saved cost over the first 12 months, for the chart.
  const chartData = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => {
        const month = i + 1;
        return {
          month: `M${month}`,
          saved: Math.round((result.costSavedYear / 12) * month),
        };
      }),
    [result.costSavedYear]
  );

  const animatedCost = useCountUp(result.costSavedYear);
  const animatedHours = useCountUp(result.hoursSavedYear);
  const animatedDays = useCountUp(result.daysBackPerYear);
  const animatedFte = useCountUp(result.fteRegained);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero */}
      <section className="pt-20 pb-10 px-4">
        <div className="container mx-auto max-w-5xl text-center space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-muted/50 px-4 py-1.5 text-sm text-muted-foreground">
            <Sparkles className="w-4 h-4 text-primary" />
            Interactive ROI Calculator
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-foreground leading-tight">
            See what you&apos;d save by
            <br />
            <span className="text-primary">doing less work</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Drag the sliders to match your team. We&apos;ll estimate the hours and
            money DoLessWork puts back in your pocket every year — in real time.
          </p>
        </div>
      </section>

      {/* Calculator */}
      <section className="pb-24 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-8 items-start">
            {/* Inputs */}
            <Card className="p-6 md:p-8 shadow-soft">
              <h2 className="text-xl font-semibold text-foreground mb-6">Your team today</h2>
              <div className="space-y-8">
                {FIELDS.map((f) => (
                  <div key={f.key}>
                    <div className="flex items-baseline justify-between mb-2">
                      <label htmlFor={`slider-${f.key}`} className="text-sm font-medium text-foreground">
                        {f.label}
                      </label>
                      <span className="text-sm font-semibold text-primary tabular-nums">
                        {number(values[f.key])} {f.suffix}
                      </span>
                    </div>
                    <Slider
                      id={`slider-${f.key}`}
                      aria-label={f.label}
                      min={f.min}
                      max={f.max}
                      step={f.step}
                      value={[values[f.key]]}
                      onValueChange={(v) => set(f.key, v[0])}
                    />
                    <p className="mt-2 text-xs text-muted-foreground">{f.help}</p>
                  </div>
                ))}
              </div>
            </Card>

            {/* Results */}
            <div className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-4">
                <StatCard
                  icon={<DollarSign className="w-5 h-5" />}
                  label="Saved per year"
                  value={currency(animatedCost)}
                  accent
                />
                <StatCard
                  icon={<Clock className="w-5 h-5" />}
                  label="Hours back per year"
                  value={`${number(animatedHours)} hrs`}
                />
                <StatCard
                  icon={<CalendarDays className="w-5 h-5" />}
                  label="Workdays reclaimed"
                  value={`${number(animatedDays)} days`}
                />
                <StatCard
                  icon={<TrendingUp className="w-5 h-5" />}
                  label="Full-time roles freed"
                  value={`${animatedFte.toFixed(1)}×`}
                />
              </div>

              <Card className="p-6 shadow-soft">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-semibold text-foreground">
                    Cumulative savings, first year
                  </h3>
                  <span className="text-xs text-muted-foreground">
                    {number(result.hoursSavedWeek)} hrs/week saved
                  </span>
                </div>
                <div className="h-56 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} margin={{ top: 4, right: 4, bottom: 0, left: -8 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                      <XAxis
                        dataKey="month"
                        tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }}
                        tickLine={false}
                        axisLine={{ stroke: "hsl(var(--border))" }}
                      />
                      <YAxis
                        tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }}
                        tickLine={false}
                        axisLine={false}
                        width={56}
                        tickFormatter={(v) => (v >= 1000 ? `$${Math.round(v / 1000)}k` : `$${v}`)}
                      />
                      <Tooltip
                        cursor={{ fill: "hsl(var(--muted))" }}
                        formatter={(v: number) => [currency(v), "Saved"]}
                        contentStyle={{
                          background: "hsl(var(--popover))",
                          border: "1px solid hsl(var(--border))",
                          borderRadius: 8,
                          fontSize: 12,
                          color: "hsl(var(--popover-foreground))",
                        }}
                        labelStyle={{ color: "hsl(var(--muted-foreground))" }}
                      />
                      <Bar dataKey="saved" radius={[4, 4, 0, 0]}>
                        {chartData.map((_, i) => (
                          <Cell key={i} fill="hsl(var(--primary))" fillOpacity={0.55 + (i / 11) * 0.45} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </Card>

              <Card className="p-6 shadow-soft bg-primary text-primary-foreground">
                <p className="text-sm/relaxed opacity-90">
                  That&apos;s about{" "}
                  <span className="font-semibold">{currency(result.costSavedYear / 12)}</span> a
                  month you could redirect from busywork to the work that actually moves your
                  business.
                </p>
                <Button
                  asChild
                  variant="secondary"
                  className="mt-4 bg-background text-foreground hover:bg-background/90"
                >
                  <Link to="/automation-tool">
                    Start automating <ArrowRight className="w-4 h-4 ml-1" />
                  </Link>
                </Button>
              </Card>
            </div>
          </div>

          <p className="mt-8 text-center text-xs text-muted-foreground max-w-2xl mx-auto">
            Estimates assume a 48-week working year and 8-hour workdays. Figures are illustrative
            and depend on your specific workflows.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
};

const StatCard = ({
  icon,
  label,
  value,
  accent = false,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  accent?: boolean;
}) => (
  <Card
    className={`p-5 shadow-soft transition-colors ${
      accent ? "border-primary/40 bg-primary-soft" : ""
    }`}
  >
    <div className="flex items-center gap-2 text-muted-foreground">
      <span className={accent ? "text-primary" : ""}>{icon}</span>
      <span className="text-xs font-medium">{label}</span>
    </div>
    <div
      className={`mt-2 text-2xl md:text-3xl font-bold tabular-nums ${
        accent ? "text-primary" : "text-foreground"
      }`}
    >
      {value}
    </div>
  </Card>
);

export default SavingsCalculator;
