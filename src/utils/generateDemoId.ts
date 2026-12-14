import { loadRecords, type StorageKey } from "@/utils/storage";

// Generates a unique demo reference such as BWF-DEMO-1234 or BWF-APP-DEMO-1234.
export function generateDemoId(key: StorageKey, prefix = "BWF-DEMO"): string {
  for (let attempt = 0; attempt < 1000; attempt++) {
    const num = Math.floor(1000 + Math.random() * 9000);
    const candidate = `${prefix}-${num}`;
    const exists = loadRecords(key).some((r) => r.id === candidate);
    if (!exists) return candidate;
  }
  return `${prefix}-${Date.now()}`;
}
