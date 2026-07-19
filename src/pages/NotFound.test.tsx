import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { screen } from "@testing-library/react";
import NotFound from "./NotFound";
import { renderWithRouter } from "@/test/render";

describe("NotFound page", () => {
  beforeEach(() => {
    vi.spyOn(console, "error").mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("renders the 404 heading and a link home", () => {
    renderWithRouter(<NotFound />, { route: "/does-not-exist" });

    expect(screen.getByRole("heading", { name: "404" })).toBeInTheDocument();
    expect(screen.getByText(/Page not found/i)).toBeInTheDocument();

    const home = screen.getByRole("link", { name: /Return to Home/i });
    expect(home).toHaveAttribute("href", "/");
  });

  it("logs the attempted route to the console", () => {
    const spy = vi.spyOn(console, "error");
    renderWithRouter(<NotFound />, { route: "/missing-page" });

    expect(spy).toHaveBeenCalledWith(
      expect.stringContaining("404 Error"),
      "/missing-page"
    );
  });
});
