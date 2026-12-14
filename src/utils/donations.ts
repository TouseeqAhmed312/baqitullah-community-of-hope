// Donation tracking helpers. Reads/writes the existing "bwf_donations" records (same key, same shape)
// and only adds an optional `status` field. Browser-only demo storage: data is not shared between devices.
import { loadRecords, type DemoRecord } from "@/utils/storage";

export const DONATION_STATUSES = ["Received", "In Process", "Delivered"] as const;
export type DonationStatus = (typeof DONATION_STATUSES)[number];
export const STATUS_NOT_UPDATED = "Status Not Yet Updated";

export type Donation = {
  id: string;
  name: string;
  phone: string;
  type: string;
  amount: number;
  createdAt: string;
  status: DonationStatus | null;
  demo: boolean;
};

const KEY = "bwf_donations";

function str(v: unknown): string {
  return typeof v === "string" ? v : "";
}

export function toDonation(r: DemoRecord): Donation {
  const s = str(r["status"]);
  const amt = Number(r["amount"]);
  return {
    id: r.id,
    name: str(r["name"]),
    phone: str(r["phone"]),
    type: str(r["type"]),
    amount: Number.isFinite(amt) ? amt : 0,
    createdAt: r.createdAt,
    status: (DONATION_STATUSES as readonly string[]).includes(s) ? (s as DonationStatus) : null,
    demo: r["demo"] === true,
  };
}

export function loadDonations(): Donation[] {
  return loadRecords(KEY)
    .map(toDonation)
    .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}

export function normalizePhone(p: string): string {
  let d = p.replace(/\D/g, "");
  if (d.startsWith("92")) d = d.slice(2);
  if (d.startsWith("0")) d = d.slice(1);
  return d;
}

/**
 * Privacy-safe lookup:
 * - receipt + phone: both must match the same record
 * - receipt only: exact receipt match
 * - phone only: returns only the single most recent matching record (never a list)
 */
export function findDonation(list: Donation[], receipt: string, phone: string): Donation | null {
  const r = receipt.trim().toUpperCase();
  const p = phone.trim() ? normalizePhone(phone) : "";
  if (!r && !p) return null;
  const matches = list.filter(
    (d) => (!r || d.id.toUpperCase() === r) && (!p || (p.length > 0 && normalizePhone(d.phone) === p)),
  );
  return matches[0] ?? null;
}

/** Shows first name and last-name initial only, e.g. "Ahmed K." */
export function maskName(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "";
  const first = parts[0]!;
  const last = parts.length > 1 ? ` ${parts[parts.length - 1]!.charAt(0).toUpperCase()}.` : "";
  return first + last;
}

export function updateDonationStatus(id: string, status: DonationStatus): boolean {
  try {
    const records = loadRecords(KEY);
    const idx = records.findIndex((r) => r.id === id);
    if (idx < 0) return false;
    records[idx] = { ...records[idx]!, status };
    window.localStorage.setItem(KEY, JSON.stringify(records));
    return true;
  } catch {
    return false;
  }
}

export function computeStats(list: Donation[], now = new Date()) {
  const weekAgo = now.getTime() - 7 * 24 * 60 * 60 * 1000;
  return {
    totalDonations: list.length,
    totalDonors: new Set(list.map((d) => normalizePhone(d.phone) || d.id)).size,
    totalAmount: list.reduce((s, d) => s + d.amount, 0),
    recent: list.filter((d) => new Date(d.createdAt).getTime() >= weekAgo).length,
  };
}

/** Adds two clearly labelled sample records (BWF-DEMO-1001/1002) for demonstration. Never real donors. */
export function addSampleDonations(): void {
  const records = loadRecords(KEY);
  const samples = [
    { id: "BWF-DEMO-1001", name: "Sample Donor (Demo)", phone: "0300 0000001", type: "Education Support", amount: "5000", status: "In Process" },
    { id: "BWF-DEMO-1002", name: "Sample Donor (Demo)", phone: "0300 0000002", type: "Zakat", amount: "10000", status: "Received" },
  ];
  for (const s of samples) {
    if (!records.some((r) => r.id === s.id)) records.push({ ...s, demo: true, createdAt: new Date().toISOString() });
  }
  window.localStorage.setItem(KEY, JSON.stringify(records));
}

export function formatDate(iso: string): string {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? "—" : d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}
