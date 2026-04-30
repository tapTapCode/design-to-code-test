import { sliceTestimonialsPage, testimonialTotalPages } from "@/lib/testimonialPagination";

describe("sliceTestimonialsPage", () => {
  const items = ["a", "b", "c", "d"];

  it("returns first page", () => {
    expect(sliceTestimonialsPage(items, 0, 2)).toEqual(["a", "b"]);
  });

  it("returns second page", () => {
    expect(sliceTestimonialsPage(items, 1, 2)).toEqual(["c", "d"]);
  });

  it("returns partial last page", () => {
    expect(sliceTestimonialsPage(["x"], 0, 2)).toEqual(["x"]);
  });
});

describe("testimonialTotalPages", () => {
  it("returns at least 1", () => {
    expect(testimonialTotalPages(0)).toBe(1);
    expect(testimonialTotalPages(1)).toBe(1);
    expect(testimonialTotalPages(2)).toBe(1);
  });

  it("counts pages for pairs", () => {
    expect(testimonialTotalPages(3)).toBe(2);
    expect(testimonialTotalPages(4)).toBe(2);
    expect(testimonialTotalPages(5)).toBe(3);
  });
});
