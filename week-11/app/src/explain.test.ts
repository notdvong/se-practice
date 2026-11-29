import { describe, expect, test } from 'vitest';
import { availabilityReason, canBook, type Booking } from './booking';
import {
  explainAvailability,
  fallbackExplanation,
  mockAdapter,
  mockFailingAdapter,
  REASON_CODES,
  type ExplainAdapter,
  type ExplainInput,
} from './explain';

const minutes = (hhmm: string): number => {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
};

// README Part 5: now 09:00, one existing booking 10:00-11:00.
const NOW = '09:00';
const BOOKINGS: Booking[] = [{ start: minutes('10:00'), end: minutes('11:00') }];

/** Runs the deterministic checker and builds the explanation input from its answer. */
function decide(start: string, end: string, opts: { blocked?: boolean; now?: string; roomLabel?: string } = {}): ExplainInput {
  const request = {
    start: minutes(start),
    end: minutes(end),
    now: minutes(opts.now ?? NOW),
    blocked: opts.blocked ?? false,
    bookings: BOOKINGS,
  };
  return {
    roomLabel: opts.roomLabel ?? 'Room A-101',
    start,
    end,
    isAvailable: canBook(request),
    reasonCode: availabilityReason(request),
  };
}

const neverAnswers: ExplainAdapter = { name: 'fake-never-answers', explain: () => new Promise(() => {}) };

function countingAdapter(): ExplainAdapter & { calls: number } {
  const adapter = {
    name: 'fake-counting',
    calls: 0,
    explain: async (input: ExplainInput) => {
      adapter.calls += 1;
      return mockAdapter.explain(input, new AbortController().signal);
    },
  };
  return adapter;
}

describe('explainAvailability — E1-E9', () => {
  test('E1 F2: available request gets an explanation that says available', async () => {
    const input = decide('11:00', '12:00');
    expect(input.reasonCode).toBe('available');
    const result = await explainAvailability(input, mockAdapter, 500);
    expect(result.source).toBe('adapter');
    expect(result.explanation).toMatch(/free|available/i);
    expect(result.explanation).not.toMatch(/unavailable|not available/i);
  });

  test('E2 F2: overlap is unavailable and the explanation mentions the overlap', async () => {
    const input = decide('10:30', '11:30');
    expect(input.reasonCode).toBe('overlap');
    expect(input.isAvailable).toBe(false);
    const result = await explainAvailability(input, mockAdapter, 500);
    expect(result.source).toBe('adapter');
    expect(result.explanation).toMatch(/unavailable/i);
    expect(result.explanation).toMatch(/overlap/i);
  });

  test('E3 F2: blocked room is room_blocked and explained as unavailable', async () => {
    const input = decide('11:00', '12:00', { blocked: true });
    expect(input.reasonCode).toBe('room_blocked');
    const result = await explainAvailability(input, mockAdapter, 500);
    expect(result.source).toBe('adapter');
    expect(result.explanation).toMatch(/unavailable/i);
    expect(result.explanation).toMatch(/blocked/i);
  });

  test('E4 F2: invalid time (12:30-12:00) is invalid_time and explained as unavailable', async () => {
    const input = decide('12:30', '12:00');
    expect(input.reasonCode).toBe('invalid_time');
    const result = await explainAvailability(input, mockAdapter, 500);
    expect(result.source).toBe('adapter');
    expect(result.explanation).toMatch(/unavailable/i);
  });

  test('E5 F2: past time (08:00-08:30 at 09:00) is past_time and explained as unavailable', async () => {
    const input = decide('08:00', '08:30');
    expect(input.reasonCode).toBe('past_time');
    const result = await explainAvailability(input, mockAdapter, 500);
    expect(result.source).toBe('adapter');
    expect(result.explanation).toMatch(/unavailable/i);
  });

  test('E6 F3: a blank room label is rejected before the adapter is called', async () => {
    const adapter = countingAdapter();
    const result = await explainAvailability(decide('11:00', '12:00', { roomLabel: '   ' }), adapter, 500);
    expect(result.source).toBe('rejected');
    expect(result.explanation).toBe('');
    expect(adapter.calls).toBe(0);
  });

  test('E7 F3: a 500-character room label is rejected', async () => {
    const adapter = countingAdapter();
    const result = await explainAvailability(decide('11:00', '12:00', { roomLabel: 'A'.repeat(500) }), adapter, 500);
    expect(result.source).toBe('rejected');
    expect(adapter.calls).toBe(0);
  });

  test('E8 F4: an adapter that never answers times out into the fallback', async () => {
    const input = decide('10:30', '11:30');
    const started = Date.now();
    const result = await explainAvailability(input, neverAnswers, 50);
    expect(Date.now() - started).toBeLessThan(1000);
    expect(result.source).toBe('fallback');
    expect(result.detail).toBe('timeout');
    expect(result.explanation).toBe(fallbackExplanation('overlap'));
  });

  test('E9 F4: an adapter that throws gives the fallback', async () => {
    const input = decide('11:00', '12:00');
    const result = await explainAvailability(input, mockFailingAdapter, 500);
    expect(result.source).toBe('fallback');
    expect(result.explanation).toBe(fallbackExplanation('available'));
  });
});

describe('explainAvailability — contract details', () => {
  test('F2: an answer that contradicts the status is replaced by the fallback', async () => {
    const liar: ExplainAdapter = { name: 'fake-liar', explain: async () => ({ explanation: 'The room is available for you.' }) };
    const result = await explainAvailability(decide('10:30', '11:30'), liar, 500);
    expect(result.source).toBe('fallback');
    expect(result.explanation).toBe(fallbackExplanation('overlap'));
  });

  test('F2: an answer naming a time that is not in the request is replaced by the fallback', async () => {
    const inventor: ExplainAdapter = { name: 'fake-inventor', explain: async () => ({ explanation: 'Room A-101 is free, and opens again at 15:45.' }) };
    const result = await explainAvailability(decide('11:00', '12:00'), inventor, 500);
    expect(result.source).toBe('fallback');
  });

  test('F2: a too long or three-sentence answer is replaced by the fallback', async () => {
    const wordy: ExplainAdapter = { name: 'fake-wordy', explain: async () => ({ explanation: 'It is free. It is really free. It is very free.' }) };
    const result = await explainAvailability(decide('11:00', '12:00'), wordy, 500);
    expect(result.source).toBe('fallback');
  });

  test('F1: the explanation never changes the checker status', async () => {
    const input = decide('10:30', '11:30');
    const before = canBook({ start: 630, end: 690, now: 540, blocked: false, bookings: BOOKINGS });
    await explainAvailability(input, mockAdapter, 500);
    await explainAvailability(input, mockFailingAdapter, 500);
    expect(canBook({ start: 630, end: 690, now: 540, blocked: false, bookings: BOOKINGS })).toBe(before);
    expect(input.isAvailable).toBe(false);
    expect(BOOKINGS).toEqual([{ start: 600, end: 660 }]);
  });

  test('F3: a status that disagrees with its reason code is rejected', async () => {
    const result = await explainAvailability({ ...decide('10:30', '11:30'), isAvailable: true }, mockAdapter, 500);
    expect(result.source).toBe('rejected');
  });

  test('every reason code has a fallback and a mock explanation that passes the output check', async () => {
    for (const reasonCode of REASON_CODES) {
      const input: ExplainInput = { roomLabel: 'Room A-101', start: '11:00', end: '12:00', isAvailable: reasonCode === 'available', reasonCode };
      expect(fallbackExplanation(reasonCode).length).toBeGreaterThan(0);
      const result = await explainAvailability(input, mockAdapter, 500);
      expect(result.source).toBe('adapter');
    }
  });
});

describe('explainAvailability — review findings', () => {
  const say = (explanation: string): ExplainAdapter => ({ name: 'fake-say', explain: async () => ({ explanation }) });

  test('V1 F2: an answer that invents a person or a booking event is replaced by the fallback', async () => {
    const input = decide('11:00', '12:00');
    const invented = [
      "Room A-101 is available because John's reservation was cancelled.",
      'Professor Smith moved the seminar, so Room A-101 is free from 11:00 to 12:00.',
    ];
    for (const text of invented) {
      const result = await explainAvailability(input, say(text), 500);
      expect(result.source).toBe('fallback');
      expect(result.explanation).toBe(fallbackExplanation('available'));
    }
  });

  test('V4 F2: an unavailable status with a sentence that still invites booking is replaced by the fallback', async () => {
    const input = decide('10:30', '11:30');
    const contradicting = [
      'Room A-101 is unavailable, but you can use it right away.',
      'Room A-101 is unavailable from 10:30 to 11:30 because it overlaps. It is open for booking.',
    ];
    for (const text of contradicting) {
      const result = await explainAvailability(input, say(text), 500);
      expect(result.source).toBe('fallback');
      expect(result.explanation).toBe(fallbackExplanation('overlap'));
    }
  });
});
