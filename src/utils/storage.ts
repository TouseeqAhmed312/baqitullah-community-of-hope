// Demo-only local storage helpers. Records are kept in the browser only.

export type StorageKey =
  | "bwf_donations"
  | "bwf_sponsorships"
  | "bwf_admissions"
  | "bwf_contacts"
  | "bwf_volunteers"
  | "bwf_newsletter";

export type DemoRecord = Record<string, unknown> & { id: string; createdAt: string };

export function loadRecords(key: StorageKey): DemoRecord[] {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (r): r is DemoRecord => !!r && typeof r === "object" && typeof (r as DemoRecord).id === "string"
    );
  } catch {
    return [];
  }
}

export function saveRecord(key: StorageKey, data: Record<string, unknown>, id: string): boolean {
  try {
    if (!data || typeof data !== "object") return false;
    const records = loadRecords(key);
    records.push({ ...data, id, createdAt: new Date().toISOString() });
    window.localStorage.setItem(key, JSON.stringify(records));
    return true;
  } catch {
    return false;
  }
}

export function emailExists(key: StorageKey, email: string): boolean {
  const target = email.trim().toLowerCase();
  return loadRecords(key).some((r) => {
    const e = r["email"] ?? r["value"];
    return typeof e === "string" && e.trim().toLowerCase() === target;
  });
}
