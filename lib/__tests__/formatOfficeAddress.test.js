import { formatOfficeAddressLines } from "@/lib/formatOfficeAddress";

describe("formatOfficeAddressLines", () => {
  it("joins address and city with a newline", () => {
    expect(
      formatOfficeAddressLines({
        address: "1740 Heritage Center Drive Suite 202",
        city: "Wake Forest, NC, 27587",
      }),
    ).toBe("1740 Heritage Center Drive Suite 202\nWake Forest, NC, 27587");
  });
});
