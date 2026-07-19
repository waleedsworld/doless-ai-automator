import "@testing-library/jest-dom/vitest";
import { afterEach, vi } from "vitest";
import { cleanup } from "@testing-library/react";

// Ensure the DOM is reset between tests.
afterEach(() => {
  cleanup();
});

// jsdom does not implement matchMedia; several components (e.g. the mobile
// hook and Radix primitives) rely on it. Provide a minimal polyfill.
if (!window.matchMedia) {
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: (query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }),
  });
}

// jsdom lacks ResizeObserver / IntersectionObserver used by some UI libs.
class MockObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}
// @ts-expect-error - assigning mock to global
window.ResizeObserver = window.ResizeObserver || MockObserver;
// @ts-expect-error - assigning mock to global
window.IntersectionObserver = window.IntersectionObserver || MockObserver;
