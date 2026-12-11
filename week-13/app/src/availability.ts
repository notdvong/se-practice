import type { Booking, CanBookInput } from './booking';
import { validateRequest, type RawRequest } from './validation';

/** The six reason codes of the Week 11 contract. They come from this deterministic code, never from a model. */
export type ReasonCode =
  | 'available'
  | 'invalid_time'
  | 'past_time'
  | 'too_long'
  | 'room_blocked'
  | 'overlap';

function isValidInterval(start: number, end: number): boolean {
  return Number.isInteger(start) && Number.isInteger(end) && 0 <= start && start < end && end <= 1440;
}

/**
 * Pure availability policy that names the rule which decided. Checked in the same order as the
 * acceptance contract: AC1 (invalid, past), AC2 (too long), AC3 (blocked), AC4 (overlap).
 * Invalid existing booking data fails closed and is reported as `overlap`, because the
 * calendar cannot be trusted to be free.
 */
export function availabilityReason({ start, end, now, blocked, bookings }: CanBookInput): ReasonCode {
  if (!isValidInterval(start, end) || !Number.isInteger(now) || now < 0 || now > 1440) return 'invalid_time';
  if (start <= now) return 'past_time';
  if (end - start > 120) return 'too_long';
  if (blocked) return 'room_blocked';
  if (!Array.isArray(bookings)) return 'overlap';

  // Do not treat malformed persisted/imported fixture entries as empty calendar space.
  if (bookings.some((booking: Booking) => !booking || !isValidInterval(booking.start, booking.end))) return 'overlap';

  // Half-open intervals: touching at either endpoint is allowed.
  if (bookings.some((booking) => start < booking.end && end > booking.start)) return 'overlap';

  return 'available';
}

/** Pure availability policy. Same answer as before; the rules now live in `availabilityReason`. */
export function isSlotAvailable(input: CanBookInput): boolean {
  return availabilityReason(input) === 'available';
}

/* ---------------------------------------------------------------------------------------------
 * Part 2 of 3 — the availability calculation of the Week 12 contract (README §3.3, rules 1-6).
 * Validation (rules 1-3) comes from ./validation; this adds rules 4-6. Bookings are only read.
 * ------------------------------------------------------------------------------------------- */

export type ContractRequest = RawRequest & { roomBlocked: boolean };

export type Decision = {
  isAvailable: boolean;
  reasonCode: ReasonCode;
  /** The booking that overlaps, for the message (rule 5 only). */
  overlapsWith?: Booking;
  /** The checked interval in minutes, when the input was valid. */
  interval?: { start: number; end: number };
  /** The duration the student entered, for the too_long message only (Issue #8). */
  requestedMinutes?: number;
};

export function checkAvailability(request: ContractRequest, bookings: readonly Booking[]): Decision {
  const validated = validateRequest(request);
  if (!validated.ok) {
    const { reasonCode, durationMinutes } = validated;
    return durationMinutes === undefined
      ? { isAvailable: false, reasonCode }
      : { isAvailable: false, reasonCode, requestedMinutes: durationMinutes };
  }

  const { start, end } = validated.request;
  const interval = { start, end };

  // Rule 4: the room is blocked.
  if (request.roomBlocked) return { isAvailable: false, reasonCode: 'room_blocked', interval };

  // Rule 5: start < booking.end and end > booking.start (touching is not overlapping).
  const clash = bookings.find((booking) => start < booking.end && end > booking.start);
  if (clash) return { isAvailable: false, reasonCode: 'overlap', overlapsWith: clash, interval };

  // Rule 6: none of the above.
  return { isAvailable: true, reasonCode: 'available', interval };
}
