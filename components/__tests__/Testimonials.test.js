import { fireEvent, render, screen } from "@testing-library/react";
import Testimonials from "@/components/Testimonials";

describe("Testimonials", () => {
  it("shows Family testimonials by default", () => {
    render(<Testimonials />);
    expect(screen.getByText(/Autumn Osbourne offered top-notch counsel/i)).toBeInTheDocument();
  });

  it("switches category and shows matching copy", async () => {
    render(<Testimonials />);

    fireEvent.click(screen.getByRole("button", { name: /^divorce$/i }));

    expect(await screen.findByText(/From the very first consultation/i)).toBeInTheDocument();
    expect(screen.queryByText(/Autumn Osbourne offered top-notch counsel/i)).not.toBeInTheDocument();
  });

  it("exposes pagination for keyboard and screen readers", () => {
    render(<Testimonials />);
    expect(screen.getByRole("tablist", { name: /testimonial pages/i })).toBeInTheDocument();
  });

  it("switches testimonial page when a pagination tab is activated", async () => {
    render(<Testimonials />);
    expect(screen.getByText(/Autumn Osbourne offered top-notch counsel/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("tab", { name: /testimonials page 2 of 2/i }));

    expect(await screen.findByText(/James L\./i)).toBeInTheDocument();
    expect(screen.queryByText(/Autumn Osbourne offered top-notch counsel/i)).not.toBeInTheDocument();
    expect(screen.getByRole("tab", { name: /testimonials page 2 of 2/i })).toHaveAttribute("aria-selected", "true");
  });
});
