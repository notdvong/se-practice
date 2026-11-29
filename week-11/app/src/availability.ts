import type { Booking, CanBookInput } from './booking';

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
