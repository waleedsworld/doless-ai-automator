import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Phone, Menu, X } from "lucide-react";
import { Link } from "react-router-dom";

export const Navigation = () => {
  return (
    <div className="w-full bg-primary py-3">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-center text-center text-primary-foreground text-sm font-medium">
          <Phone className="w-4 h-4 mr-2" aria-hidden="true" />
          <span>Call us: </span>
          <a
            href="tel:+17343362695"
            className="ml-1 underline-offset-2 hover:underline focus-visible:underline"
          >
            (+1) 734 336-2695
          </a>
        </div>
      </div>
    </div>
  );
};

const navLinks = [
  { label: "Why DoLessWork", to: "/#why", type: "anchor" as const, href: "#why" },
  { label: "Features", to: "/#features", type: "anchor" as const, href: "#features" },
  { label: "Automation Tool", to: "/automation-tool", type: "route" as const },
  { label: "Browser", to: "/browser", type: "route" as const },
  { label: "ROI Calculator", to: "/savings-calculator", type: "route" as const },
  { label: "About", to: "/about", type: "route" as const },
  { label: "Gesture Control", to: "/gesture-control", type: "route" as const },
  { label: "Testimonials", to: "/#testimonials", type: "anchor" as const, href: "#testimonials" },
  { label: "Beta Testing", to: "/#testing", type: "anchor" as const, href: "#testing" },
];

export const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-background/80 backdrop-blur-sm border-b border-border/50 sticky top-0 z-50">
      <nav className="container mx-auto px-6 py-4" aria-label="Main navigation">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <img
              src="/brand-mark.webp"
              alt="DoLessWork logo"
              width={56}
              height={84}
              decoding="async"
              className="h-14 w-auto"
            />
            <Link to="/" className="text-xl font-semibold text-foreground tracking-tight hover:text-primary transition-colors">DoLessWork</Link>
          </div>

          <div className="hidden lg:flex items-center space-x-6 xl:space-x-8">
            {navLinks.map((link) =>
              link.type === "anchor" ? (
                <a key={link.label} href={link.href} className="text-muted-foreground hover:text-foreground transition-colors text-sm font-medium">
                  {link.label}
                </a>
              ) : (
                <Link key={link.label} to={link.to} className="text-muted-foreground hover:text-foreground transition-colors text-sm font-medium">
                  {link.label}
                </Link>
              )
            )}
          </div>

          <div className="flex items-center gap-2">
            <Button variant="default" className="hidden sm:inline-flex bg-foreground text-background hover:bg-foreground/90 font-medium px-6 rounded-minimal">
              Try DoLessWork
            </Button>

            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
              className="lg:hidden inline-flex items-center justify-center p-2 rounded-minimal text-foreground hover:bg-muted transition-colors"
            >
              {open ? <X className="w-6 h-6" aria-hidden="true" /> : <Menu className="w-6 h-6" aria-hidden="true" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {open && (
          <div id="mobile-menu" className="lg:hidden mt-4 pb-2 flex flex-col space-y-1 animate-in fade-in slide-in-from-top-2">

            {navLinks.map((link) =>
              link.type === "anchor" ? (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="px-3 py-2 rounded-minimal text-muted-foreground hover:text-foreground hover:bg-muted transition-colors text-sm font-medium"
                >
                  {link.label}
                </a>
              ) : (
                <Link
                  key={link.label}
                  to={link.to}
                  onClick={() => setOpen(false)}
                  className="px-3 py-2 rounded-minimal text-muted-foreground hover:text-foreground hover:bg-muted transition-colors text-sm font-medium"
                >
                  {link.label}
                </Link>
              )
            )}
            <Button variant="default" className="mt-2 bg-foreground text-background hover:bg-foreground/90 font-medium rounded-minimal">
              Try DoLessWork
            </Button>
          </div>
        )}
      </nav>
    </header>
  );
};
