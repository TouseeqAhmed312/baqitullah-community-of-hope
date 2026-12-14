import { describe, expect, it } from "vitest";
import { computeStats, findDonation, maskName, type Donation } from "@/utils/donations";

const d = (id: string, phone: string, createdAt: string, amount = 1000): Donation => ({
  id, name: "Ahmed Khan", phone, type: "Zakat", amount, createdAt, status: null, demo: false,
});
const list = [d("BWF-DEMO-2000", "0300 1112223", "2026-12-10T00:00:00Z"), d("BWF-DEMO-1000", "0300 1112223", "2026-12-01T00:00:00Z"), d("BWF-DEMO-3000", "0321 9998887", "2026-12-05T00:00:00Z")];

describe("donation tracking", () => {
  it("finds by receipt ID alone", () => {
    expect(findDonation(list, "bwf-demo-3000", "")?.id).toBe("BWF-DEMO-3000");
  });
  it("requires receipt and phone to match the same record when both are given", () => {
    expect(findDonation(list, "BWF-DEMO-3000", "03001112223")).toBeNull();
  });
  it("phone alone returns only one record, the most recent", () => {
    expect(findDonation(list, "", "+92 300 1112223")?.id).toBe("BWF-DEMO-2000");
  });
  it("masks donor name to first name and initial", () => {
    expect(maskName("Ahmed Ali Khan")).toBe("Ahmed K.");
  });
  it("stats are zero with no records", () => {
    expect(computeStats([])).toEqual({ totalDonations: 0, totalDonors: 0, totalAmount: 0, recent: 0 });
  });
  it("counts unique donors by phone", () => {
    const s = computeStats(list, new Date("2026-12-12T00:00:00Z"));
    expect(s.totalDonors).toBe(2);
    expect(s.totalAmount).toBe(3000);
    expect(s.recent).toBe(2);
  });
});
