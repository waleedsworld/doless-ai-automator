import { describe, it, expect } from "vitest";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Navigation, Header } from "./Navigation";
import { renderWithRouter } from "@/test/render";

describe("Navigation (top contact bar)", () => {
  it("shows the contact phone number", () => {
    renderWithRouter(<Navigation />);
    expect(screen.getByText(/734 336-2695/)).toBeInTheDocument();
  });
});

describe("Header (main nav)", () => {
  it("renders the brand link pointing home", () => {
    renderWithRouter(<Header />);
    const brand = screen.getByRole("link", { name: "DoLessWork" });
    expect(brand).toHaveAttribute("href", "/");
  });

  it("renders route links to the core product pages", () => {
    renderWithRouter(<Header />);
    // Desktop nav renders route links; assert the important destinations exist.
    const automation = screen.getAllByRole("link", { name: "Automation Tool" })[0];
    const browser = screen.getAllByRole("link", { name: "Browser" })[0];
    const about = screen.getAllByRole("link", { name: "About" })[0];
    expect(automation).toHaveAttribute("href", "/automation-tool");
    expect(browser).toHaveAttribute("href", "/browser");
    expect(about).toHaveAttribute("href", "/about");
  });

  it("toggles the mobile menu open and closed", async () => {
    const user = userEvent.setup();
    renderWithRouter(<Header />);

    const toggle = screen.getByRole("button", { name: "Open menu" });
    expect(toggle).toHaveAttribute("aria-expanded", "false");

    await user.click(toggle);

    const closeToggle = screen.getByRole("button", { name: "Close menu" });
    expect(closeToggle).toHaveAttribute("aria-expanded", "true");

    await user.click(closeToggle);
    expect(
      screen.getByRole("button", { name: "Open menu" })
    ).toHaveAttribute("aria-expanded", "false");
  });
});
