import type { Booking, CanBookInput } from './booking';
import { parseRequest, type RawRequest } from './validation';
import { decide } from './rules';

/** The six reason codes of the Week 11 contract. They come from this deterministic code, never from a model. */
export type ReasonCode =
  | 'available'
  | 'invalid_time'
  | 'past_time'
  | 'too_long'
  | 'room_blocked'
  | 'overlap';

/**
 * Pure availability policy that names the rule which decided. The rules and their order live in
 * `rules.ts` (Strategy); this keeps the Week 07-11 interface with times in minutes.
 */
export function availabilityReason({ start, end, now, blocked, bookings }: CanBookInput): ReasonCode {
  return decide({ start, end, now, blocked, bookings });
}

/** Pure availability policy. Same answer as before; the rules now live in `availabilityReason`. */
export function isSlotAvailable(input: CanBookInput): boolean {
  return availabilityReason(input) === 'available';
}

/* ---------------------------------------------------------------------------------------------
 * The availability calculation for form values (start + duration). Parsing comes from
 * ./validation; the decision comes from the same rule list as availabilityReason(). Bookings are only read.
 * ------------------------------------------------------------------------------------------- */

export type ContractRequest = RawRequest & { roomBlocked: boolean };

export type Decision = {
  isAvailable: boolean;
  reasonCode: ReasonCode;
  /** The booking that overlaps, for the message (overlap only). */
  overlapsWith?: Booking;
  /** The checked interval in minutes, when the input was valid. */
  interval?: { start: number; end: number };
};

export function checkAvailability(request: ContractRequest, bookings: readonly Booking[]): Decision {
  const parsed = parseRequest(request);
  if (!parsed) return { isAvailable: false, reasonCode: 'invalid_time' };

  const { start, end, now } = parsed;
  const reasonCode = decide({ start, end, now, blocked: request.roomBlocked, bookings });
  if (reasonCode === 'invalid_time') return { isAvailable: false, reasonCode };

  const interval = { start, end };
  const overlapsWith =
    reasonCode === 'overlap' ? bookings.find((booking) => start < booking.end && end > booking.start) : undefined;
  return { isAvailable: reasonCode === 'available', reasonCode, ...(overlapsWith ? { overlapsWith } : {}), interval };
}
