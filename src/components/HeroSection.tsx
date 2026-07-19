import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";

export const HeroSection = () => {
  return (
    <section aria-labelledby="hero-heading" className="min-h-[80vh] bg-background relative overflow-hidden">
      {/* Ambient decorative backdrop */}
      <div className="pointer-events-none absolute inset-0 bg-hero-glow" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 bg-dot-grid" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl animate-float"
        aria-hidden="true"
      />

      {/* Content */}
      <div className="container relative mx-auto px-4 pt-40 pb-32">
        <div className="max-w-4xl mx-auto text-center">
          <div className="space-y-12">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-soft border border-primary/20 rounded-full text-primary text-sm font-medium animate-fade-in-up animate-pulse-glow">
                <Sparkles className="w-4 h-4" aria-hidden="true" />
                Now in public beta
              </div>

              <h1
                id="hero-heading"
                className="text-5xl md:text-6xl lg:text-7xl font-light text-foreground leading-[1.05] tracking-tight animate-fade-in-up"
                style={{ animationDelay: "80ms" }}
              >
                <span className="text-gradient font-medium">Work Smarter</span>,{" "}
                Not Harder.
              </h1>

              <p
                className="text-2xl md:text-3xl text-muted-foreground leading-relaxed max-w-3xl mx-auto font-light animate-fade-in-up"
                style={{ animationDelay: "160ms" }}
              >
                The Browser That <span className="text-primary font-medium">Works For You</span>
              </p>

              <p
                className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto animate-fade-in-up"
                style={{ animationDelay: "240ms" }}
              >
                <span className="text-primary font-semibold">Multi-agent AI browser</span> that automates web tasks.
                <span className="text-primary font-medium">Search, analyze, execute</span> — while you focus on what matters.
              </p>
            </div>

            <div className="space-y-6 animate-fade-in-up" style={{ animationDelay: "320ms" }}>
              <Button
                size="lg"
                className="bg-foreground text-background hover:bg-foreground/90 font-semibold px-10 py-4 text-lg rounded-minimal group shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
              >
                Try DoLessWork Free
                <ArrowRight className="w-5 h-5 ml-3 group-hover:translate-x-1 transition-transform" />
              </Button>
              <p className="text-sm text-muted-foreground font-medium">
                <span className="text-primary">Free</span> • <span className="text-primary">No signup</span> • <span className="text-primary">Available worldwide</span>
              </p>
            </div>
          </div>
        </div>

        {/* Enhanced Feature Cards */}
        <div className="mt-32 max-w-5xl mx-auto animate-fade-in-up" style={{ animationDelay: "420ms" }}>
          <div className="bg-card border border-border rounded-2xl p-2 shadow-soft ring-sweep">
            <div className="bg-background rounded-xl p-12">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                {[
                  { title: "Multi-Agent", rest: " System", desc: "AI agents collaborating seamlessly" },
                  { title: "Web", rest: " Automation", desc: "Execute tasks across any platform" },
                  { title: "Natural", rest: " Language", desc: "Simple commands, powerful results" },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="text-center space-y-4 group rounded-xl p-4 hover-lift cursor-default"
                  >
                    <div className="w-12 h-12 bg-primary/10 rounded-2xl mx-auto flex items-center justify-center group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                      <div className="w-3 h-3 bg-primary rounded-full group-hover:animate-pulse" />
                    </div>
                    <div className="space-y-2">
                      <p className="text-base font-semibold text-foreground">
                        <span className="text-primary">{item.title}</span>
                        {item.rest}
                      </p>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
