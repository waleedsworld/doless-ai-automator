import { useLocation } from "react-router-dom";

export type LandingVariant = "a" | "b";

/**
 * Reads the active A/B landing variant from the URL query string.
 *
 * Usage:
 *   /            -> variant "a" (default / control)
 *   /?variant=b  -> variant "b" (experimental hero + CTA)
 *
 * Any value other than "b" (including a missing param) resolves to the
 * control variant "a", so the toggle fails safe.
 */
export const useVariant = (): LandingVariant => {
  const { search } = useLocation();
  const value = new URLSearchParams(search).get("variant")?.toLowerCase();
  return value === "b" ? "b" : "a";
};
