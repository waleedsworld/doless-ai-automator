import { describe, it, expect } from "vitest";
import { cn } from "./utils";

describe("cn (class name helper)", () => {
  it("joins multiple class strings", () => {
    expect(cn("a", "b", "c")).toBe("a b c");
  });

  it("ignores falsy values", () => {
    expect(cn("a", false, null, undefined, "", "b")).toBe("a b");
  });

  it("supports conditional object syntax from clsx", () => {
    expect(cn("base", { active: true, hidden: false })).toBe("base active");
  });

  it("dedupes conflicting tailwind classes, last one wins", () => {
    // tailwind-merge should collapse conflicting padding utilities.
    expect(cn("p-2", "p-4")).toBe("p-4");
    expect(cn("text-sm", "text-lg")).toBe("text-lg");
  });

  it("keeps non-conflicting tailwind classes together", () => {
    expect(cn("px-2", "py-4", "text-red-500")).toBe("px-2 py-4 text-red-500");
  });

  it("flattens arrays of class values", () => {
    expect(cn(["a", "b"], "c")).toBe("a b c");
  });
});
