import { AbstractControl, ValidationErrors } from '@angular/forms';

/** Today's date in the user's local time zone, as YYYY-MM-DD (the format of <input type="date">). */
export function localIsoDate(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/** Tunisian numbers: 8 digits starting 2–9, optionally prefixed by +216, 00216 or 0. */
export function tunisianPhone(control: AbstractControl): ValidationErrors | null {
  const raw = String(control.value ?? '').trim();
  if (!raw) return null; // Validators.required handles empty values
  const normalized = raw.replace(/[\s.\-()]/g, '');
  return /^(?:\+216|00216|0)?[2-9]\d{7}$/.test(normalized) ? null : { phone: true };
}

/**
 * Rejects dates before today. Compares YYYY-MM-DD strings, so it is independent
 * of time zones (`new Date('2026-01-01')` would be parsed as UTC midnight).
 */
export function notPastDate(control: AbstractControl): ValidationErrors | null {
  const value = String(control.value ?? '');
  if (!value) return null;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return { date: true };
  return value < localIsoDate() ? { pastDate: true } : null;
}
