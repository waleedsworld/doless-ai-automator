import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import App from "./App";

// App mounts its own BrowserRouter; in jsdom the default location is "/", so
// this is a mount/smoke test of the whole provider + router tree rendering the
// Index route without crashing.
describe("App", () => {
  it("mounts the full application tree and renders the home route", () => {
    render(<App />);
    // The brand appears in the sticky Header on the Index page.
    expect(
      screen.getAllByRole("link", { name: "DoLessWork" }).length
    ).toBeGreaterThan(0);
  });
});
