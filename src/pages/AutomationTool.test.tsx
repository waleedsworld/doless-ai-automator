import { describe, it, expect } from "vitest";
import { screen } from "@testing-library/react";
import AutomationTool from "./AutomationTool";
import { renderWithRouter } from "@/test/render";

describe("AutomationTool page", () => {
  it("renders the hero heading and primary CTAs", () => {
    renderWithRouter(<AutomationTool />);

    // "Automation" appears in several places; assert the hero h1 specifically.
    const h1 = screen.getByRole("heading", { level: 1 });
    expect(h1).toHaveTextContent(/Smart Task/);
    expect(h1).toHaveTextContent(/Automation/);
    expect(
      screen.getByRole("button", { name: /Generate Automation/i })
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Try it/i })).toBeInTheDocument();
  });

  it("shows the key-features section", () => {
    renderWithRouter(<AutomationTool />);
    expect(
      screen.getByRole("heading", { name: /Key Features/i })
    ).toBeInTheDocument();
  });
});
