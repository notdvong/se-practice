import type { Booking } from './booking';
import type { ReasonCode } from './availability';

/**
 * Strategy: each availability rule is one object with the reason code it reports and the test
 * that makes it fail. Both entry points (`availabilityReason()` for minutes, `checkAvailability()`
 * for form values) walk the same ordered list, so the rule order and the rules cannot drift apart.
 */
export type RuleContext = {
  start: number;
  end: number;
  now: number;
  blocked: boolean;
  bookings: readonly Booking[] | unknown;
};

export type AvailabilityRule = {
  code: Exclude<ReasonCode, 'available'>;
  fails: (context: RuleContext) => boolean;
};

export const DAY_END = 24 * 60;
export const MAX_DURATION_MINUTES = 120;

export function isValidInterval(start: number, end: number): boolean {
  return Number.isInteger(start) && Number.isInteger(end) && 0 <= start && start < end && end <= DAY_END;
}

function isValidBookingList(bookings: unknown): bookings is readonly Booking[] {
  // Malformed booking data fails closed: the calendar cannot be trusted to be free.
  return Array.isArray(bookings) && bookings.every((booking: Booking) => booking && isValidInterval(booking.start, booking.end));
}

/** The contract's order: invalid_time → past_time → too_long → room_blocked → overlap. */
export const RULES: readonly AvailabilityRule[] = [
  {
    code: 'invalid_time',
    fails: ({ start, end, now }) => !isValidInterval(start, end) || !Number.isInteger(now) || now < 0 || now > DAY_END,
  },
  { code: 'past_time', fails: ({ start, now }) => start <= now },
  { code: 'too_long', fails: ({ start, end }) => end - start > MAX_DURATION_MINUTES },
  { code: 'room_blocked', fails: ({ blocked }) => blocked },
  {
    code: 'overlap',
    // Half-open intervals: touching at either endpoint is allowed.
    fails: ({ start, end, bookings }) =>
      !isValidBookingList(bookings) || bookings.some((booking) => start < booking.end && end > booking.start),
  },
];

/** Walks the rules in order; the first one that fails decides. */
export function decide(context: RuleContext, rules: readonly AvailabilityRule[] = RULES): ReasonCode {
  return rules.find((rule) => rule.fails(context))?.code ?? 'available';
}
