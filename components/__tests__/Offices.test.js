import { render, screen } from "@testing-library/react";
import Offices from "@/components/Offices";

describe("Offices", () => {
  it("renders each office heading", () => {
    render(<Offices />);
    expect(screen.getByRole("heading", { name: /Durham Office/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /Wake Forest Office/i })).toBeInTheDocument();
    const mapLinks = screen.getAllByRole("link").filter((a) => a.getAttribute("href")?.includes("maps.google"));
    expect(mapLinks.length).toBeGreaterThanOrEqual(4);
  });
});
