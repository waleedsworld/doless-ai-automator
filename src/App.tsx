import { Suspense, lazy } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";

// Route-level code splitting: only the landing page ships in the initial
// bundle. Secondary pages (and their heavier dependencies — the browser
// console, gesture-control logic, etc.) load on demand, cutting the
// first-paint JS for the most-visited route.
const About = lazy(() => import("./pages/About"));
const GestureControl = lazy(() => import("./pages/GestureControl"));
const AutomationTool = lazy(() => import("./pages/AutomationTool"));
const Browser = lazy(() => import("./pages/Browser"));
const SavingsCalculator = lazy(() => import("./pages/SavingsCalculator"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient();

// Lightweight, accessible fallback shown while a lazy route loads.
const RouteFallback = () => (
  <div
    className="min-h-screen flex items-center justify-center bg-background"
    role="status"
    aria-live="polite"
  >
    <span className="sr-only">Loading…</span>
    <div
      className="h-8 w-8 rounded-full border-2 border-muted border-t-primary animate-spin motion-reduce:animate-none"
      aria-hidden="true"
    />
  </div>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/about" element={<About />} />
            <Route path="/gesture-control" element={<GestureControl />} />
            <Route path="/automation-tool" element={<AutomationTool />} />
            <Route path="/browser" element={<Browser />} />
            <Route path="/savings-calculator" element={<SavingsCalculator />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
