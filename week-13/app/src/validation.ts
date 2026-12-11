import type { ReasonCode } from './availability';

/**
 * Part 1 of 3 — validation (README §3.3, rules 1-3).
 * Turns the raw form values into minutes and stops at the first input rule that fails.
 * No booking data is read here.
 */
export type RawRequest = {
  start: string; // "HH:MM"
  durationMinutes: string | number; // whatever the duration field holds
  now: string; // "HH:MM"
};

export type ValidRequest = { start: number; end: number; now: number; durationMinutes: number };

export type ValidationResult =
  | { ok: true; request: ValidRequest }
  | { ok: false; reasonCode: Extract<ReasonCode, 'invalid_time' | 'past_time' | 'too_long'>; durationMinutes?: number };

export const MAX_DURATION_MINUTES = 120;
export const DAY_END = 24 * 60;

const TIME = /^([01]\d|2[0-3]):([0-5]\d)$/;

/** "HH:MM" → minutes after midnight, or null for anything else. */
export function parseTime(value: unknown): number | null {
  if (typeof value !== 'string') return null;
  const match = TIME.exec(value.trim());
  return match ? Number(match[1]) * 60 + Number(match[2]) : null;
}

/** A duration field value → a number, or null when it is not a plain decimal number. */
export function parseDuration(value: unknown): number | null {
  if (typeof value === 'number') return Number.isFinite(value) ? value : null;
  if (typeof value !== 'string' || !/^\s*-?\d+(\.\d+)?\s*$/.test(value)) return null;
  return Number(value);
}

export function validateRequest(raw: RawRequest): ValidationResult {
  const start = parseTime(raw.start);
  const now = parseTime(raw.now);
  const duration = parseDuration(raw.durationMinutes);

  // Rule 1: not a whole number, 0 or less, or the end is after 24:00 (an unreadable time is also invalid).
  if (start === null || now === null || duration === null || !Number.isInteger(duration) || duration <= 0) {
    return { ok: false, reasonCode: 'invalid_time' };
  }
  const end = start + duration;
  if (end > DAY_END) return { ok: false, reasonCode: 'invalid_time' };

  // Rule 2: the start is not after the current time.
  if (start <= now) return { ok: false, reasonCode: 'past_time' };

  // Rule 3: more than 120 minutes.
  // The entered duration goes back with the code, so the message can repeat it (Issue #8).
  if (duration > MAX_DURATION_MINUTES) return { ok: false, reasonCode: 'too_long', durationMinutes: duration };

  return { ok: true, request: { start, end, now, durationMinutes: duration } };
}
