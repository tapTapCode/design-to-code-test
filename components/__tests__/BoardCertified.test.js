import { render, screen } from "@testing-library/react";
import BoardCertified from "@/components/BoardCertified";

describe("BoardCertified", () => {
  it("renders the board certified seal image and section heading", () => {
    render(<BoardCertified />);

    const img = screen.getByRole("img", {
      name: /Board Certified — North Carolina family law specialization/i,
    });
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute("src");
    expect(img.getAttribute("src")).toMatch(/board-certified-logo/i);

    expect(screen.getByRole("heading", { name: /Board-Certified Specialists/i })).toBeInTheDocument();
  });
});
