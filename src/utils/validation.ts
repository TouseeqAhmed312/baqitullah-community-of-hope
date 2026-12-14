export function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

// Accepts Pakistani mobile numbers and reasonable international formats.
export function isValidPhone(value: string): boolean {
  const v = value.trim();
  if (!/^\+?[0-9][0-9\s-]{7,15}$/.test(v)) return false;
  const digits = v.replace(/\D/g, "");
  return digits.length >= 10 && digits.length <= 15;
}

export function isValidPositiveNumber(value: string): boolean {
  const n = Number(value);
  return Number.isFinite(n) && n > 0;
}

export function isValidPositiveInteger(value: string): boolean {
  const n = Number(value);
  return Number.isInteger(n) && n > 0;
}

export function isValidAge(value: string): boolean {
  const n = Number(value);
  return Number.isInteger(n) && n > 0 && n <= 100;
}
