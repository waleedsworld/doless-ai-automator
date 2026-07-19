import { Button } from "@/components/ui/button";
import { ArrowRight, Bot, Play, Terminal } from "lucide-react";

/**
 * HeroSectionB — experimental A/B variant of the landing hero.
 *
 * Differences vs. the control (HeroSection):
 *  - Distinct headline: outcome-led "Stop clicking. Start delegating."
 *  - Left-aligned split layout (copy on the left, live command preview on
 *    the right) instead of the centered stack.
 *  - Dual CTA: a primary "Automate my first task" plus a secondary
 *    "Watch 60-sec demo" ghost button.
 *
 * Rendered only when the URL carries ?variant=b (see useVariant()).
 */
export const HeroSectionB = () => {
  return (
    <section className="min-h-[80vh] bg-background relative overflow-hidden">
      <div className="container mx-auto px-4 pt-40 pb-32">
        <div className="grid lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
          {/* Left: copy + CTAs */}
          <div className="space-y-8 text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-soft border border-primary/20 rounded-full text-primary text-sm font-medium">
              <Bot className="w-4 h-4" />
              Agentic browser • public beta
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-light text-foreground leading-[1.05] tracking-tight">
              Stop clicking.{" "}
              <span className="text-primary font-medium">Start delegating.</span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-xl">
              Describe a task in plain English and a{" "}
              <span className="text-primary font-medium">team of AI agents</span>{" "}
              runs it in a real browser — searching, filling forms and clicking
              through, so you don&apos;t have to.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <Button
                size="lg"
                className="bg-foreground text-background hover:bg-foreground/90 font-semibold px-8 py-4 text-lg rounded-minimal group shadow-soft"
              >
                Automate my first task
                <ArrowRight className="w-5 h-5 ml-3 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                size="lg"
                variant="ghost"
                className="font-semibold px-6 py-4 text-lg rounded-minimal text-foreground hover:bg-primary-soft group"
              >
                <Play className="w-5 h-5 mr-2 text-primary" />
                Watch 60-sec demo
              </Button>
            </div>

            <p className="text-sm text-muted-foreground font-medium">
              <span className="text-primary">Free</span> •{" "}
              <span className="text-primary">No signup</span> •{" "}
              <span className="text-primary">Available worldwide</span>
            </p>
          </div>

          {/* Right: live command preview */}
          <div className="relative">
            <div className="bg-card border border-border rounded-2xl p-2 shadow-soft">
              <div className="bg-foreground rounded-xl overflow-hidden">
                <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10">
                  <span className="w-3 h-3 rounded-full bg-primary/80" />
                  <span className="w-3 h-3 rounded-full bg-white/20" />
                  <span className="w-3 h-3 rounded-full bg-white/20" />
                  <span className="ml-2 inline-flex items-center gap-1.5 text-xs text-white/60 font-mono">
                    <Terminal className="w-3.5 h-3.5" />
                    doless — agent run
                  </span>
                </div>
                <div className="p-5 font-mono text-sm space-y-2 text-white/90">
                  <p>
                    <span className="text-primary">›</span> book the cheapest
                    flight NYC → Lisbon next Friday
                  </p>
                  <p className="text-white/50">— spawning research agent…</p>
                  <p className="text-white/50">— comparing 14 fares across 3 sites</p>
                  <p className="text-white/50">— filling passenger details</p>
                  <p className="text-primary">✓ booked • confirmation sent</p>
                </div>
              </div>
            </div>

            {/* Floating stat chips */}
            <div className="absolute -bottom-5 -left-4 bg-card border border-border rounded-xl px-4 py-3 shadow-soft hidden sm:block">
              <p className="text-2xl font-semibold text-foreground leading-none">3×</p>
              <p className="text-xs text-muted-foreground mt-1">agents in parallel</p>
            </div>
            <div className="absolute -top-5 -right-4 bg-card border border-border rounded-xl px-4 py-3 shadow-soft hidden sm:block">
              <p className="text-2xl font-semibold text-primary leading-none">0</p>
              <p className="text-xs text-muted-foreground mt-1">clicks from you</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
