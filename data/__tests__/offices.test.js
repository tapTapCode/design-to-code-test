import { OFFICES } from "@/data/offices";

describe("OFFICES", () => {
  it("lists every office with required fields", () => {
    expect(OFFICES.length).toBeGreaterThan(0);
    for (const o of OFFICES) {
      expect(o.name).toBeTruthy();
      expect(o.address).toBeTruthy();
      expect(o.city).toBeTruthy();
      expect(o.mapUrl).toMatch(/^https?:\/\//);
    }
  });
});
