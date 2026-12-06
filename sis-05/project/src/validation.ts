import type { ReasonCode } from './availability';
import { decide, DAY_END, MAX_DURATION_MINUTES, RULES } from './rules';

/**
 * Parsing and validation of the form values. Turns "HH:MM" and the duration into minutes;
 * the input rules themselves (invalid_time, past_time, too_long) come from the shared list in rules.ts.
 */
export type RawRequest = {
  start: string; // "HH:MM"
  durationMinutes: string | number; // whatever the duration field holds
  now: string; // "HH:MM"
};

export type ValidRequest = { start: number; end: number; now: number; durationMinutes: number };

export type ValidationResult =
  | { ok: true; request: ValidRequest }
  | { ok: false; reasonCode: Extract<ReasonCode, 'invalid_time' | 'past_time' | 'too_long'> };

export { DAY_END, MAX_DURATION_MINUTES };

const TIME = /^([01]\d|2[0-3]):([0-5]\d)$/;
const INPUT_RULES = RULES.filter((rule) => ['invalid_time', 'past_time', 'too_long'].includes(rule.code));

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

/** The request in minutes, or null when a time or the duration cannot be read. */
export function parseRequest(raw: RawRequest): ValidRequest | null {
  const start = parseTime(raw.start);
  const now = parseTime(raw.now);
  const duration = parseDuration(raw.durationMinutes);
  if (start === null || now === null || duration === null) return null;
  return { start, end: start + duration, now, durationMinutes: duration };
}

export function validateRequest(raw: RawRequest): ValidationResult {
  const request = parseRequest(raw);
  if (!request) return { ok: false, reasonCode: 'invalid_time' };
  const code = decide({ ...request, blocked: false, bookings: [] }, INPUT_RULES);
  return code === 'available' ? { ok: true, request } : { ok: false, reasonCode: code as 'invalid_time' | 'past_time' | 'too_long' };
}
