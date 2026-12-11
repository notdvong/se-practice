import type { Decision, ReasonCode } from './availability';
import { MAX_DURATION_MINUTES } from './validation';

/** Part of the UI display: the sentence the student sees for each reason code (SC6). Plain text only. */
export function formatTime(minutes: number): string {
  const h = Math.floor(minutes / 60).toString().padStart(2, '0');
  const m = (minutes % 60).toString().padStart(2, '0');
  return `${h}:${m}`;
}

const FIXED: Record<Exclude<ReasonCode, 'overlap' | 'available'>, string> = {
  invalid_time: 'Enter a duration from 1 to 120 minutes, as a whole number, that ends by 24:00.',
  past_time: 'Choose a start time later than now.',
  too_long: 'A booking can last at most 120 minutes.',
  room_blocked: 'Room A-101 is blocked.',
};

export function messageFor(decision: Decision, roomLabel = 'Room A-101'): string {
  const { reasonCode, overlapsWith, interval } = decision;
  if (reasonCode === 'overlap' && overlapsWith) {
    return `Overlaps the booking ${formatTime(overlapsWith.start)}-${formatTime(overlapsWith.end)}.`;
  }
  if (reasonCode === 'available' && interval) {
    return `${roomLabel} is available ${formatTime(interval.start)}-${formatTime(interval.end)}.`;
  }
  if (reasonCode === 'overlap') return 'Overlaps an existing booking.';
  if (reasonCode === 'available') return `${roomLabel} is available.`;
  // Issue #8: say what was entered, the limit, and what to do. The reason code stays too_long.
  if (reasonCode === 'too_long' && decision.requestedMinutes !== undefined) {
    return `${decision.requestedMinutes} minutes is too long: a booking can last at most ${MAX_DURATION_MINUTES} minutes. Choose ${MAX_DURATION_MINUTES} minutes or less, or split it into two bookings.`;
  }
  return FIXED[reasonCode];
}
