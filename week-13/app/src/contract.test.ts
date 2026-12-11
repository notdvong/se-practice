import { describe, expect, test } from 'vitest';
import { checkAvailability, type ContractRequest } from './availability';
import { BOOKINGS } from './bookings';
import { messageFor } from './messages';
import { validateRequest } from './validation';

// README §3.5: now 09:00, B1 10:00-11:00 and B2 14:00-15:00, not blocked unless stated.
const base: ContractRequest = { start: '11:30', durationMinutes: '60', now: '09:00', roomBlocked: false };
const run = (change: Partial<ContractRequest>) => checkAvailability({ ...base, ...change }, BOOKINGS);
const snapshot = JSON.stringify(BOOKINGS);

describe('Week 12 contract, T1-T8', () => {
  test('T1 11:30, 60 min → available', () => {
    const d = run({});
    expect(d).toMatchObject({ isAvailable: true, reasonCode: 'available' });
    expect(messageFor(d)).toBe('Room A-101 is available 11:30-12:30.');
  });
  test('T2 10:30, 60 min → overlap with B1', () => {
    const d = run({ start: '10:30' });
    expect(d).toMatchObject({ isAvailable: false, reasonCode: 'overlap' });
    expect(messageFor(d)).toBe('Overlaps the booking 10:00-11:00.');
  });
  test('T3 11:30, 60 min, blocked → room_blocked', () => {
    expect(run({ roomBlocked: true })).toMatchObject({ isAvailable: false, reasonCode: 'room_blocked' });
  });
  test('T4 11:30, 0 min → invalid_time', () => {
    expect(run({ durationMinutes: '0' })).toMatchObject({ isAvailable: false, reasonCode: 'invalid_time' });
  });
  test('T5 11:30, 121 min → too_long', () => {
    expect(run({ durationMinutes: '121' })).toMatchObject({ isAvailable: false, reasonCode: 'too_long' });
  });
  test('T6 08:00, 30 min → past_time', () => {
    expect(run({ start: '08:00', durationMinutes: '30' })).toMatchObject({ isAvailable: false, reasonCode: 'past_time' });
  });
  test('T7 13:00, 60 min (ends when B2 starts) → available', () => {
    expect(run({ start: '13:00' })).toMatchObject({ isAvailable: true, reasonCode: 'available' });
  });
  test('T8 after T1-T7 the bookings are still exactly B1 and B2', () => {
    expect(JSON.stringify(BOOKINGS)).toBe(snapshot);
    expect(BOOKINGS.map((b) => [b.id, b.start, b.end])).toEqual([['B1', 600, 660], ['B2', 840, 900]]);
    expect(Object.isFrozen(BOOKINGS) && Object.isFrozen(BOOKINGS[0])).toBe(true);
  });
});

describe('rule order and hostile input', () => {
  test.each(['abc', '-5', '1.5', '', '<img src=x onerror=alert(1)>'])('duration %j → invalid_time', (value) => {
    expect(run({ durationMinutes: value }).reasonCode).toBe('invalid_time');
  });
  test('an end after 24:00 → invalid_time', () => {
    expect(run({ start: '23:30', durationMinutes: '60' }).reasonCode).toBe('invalid_time');
  });
  test('start equal to now → past_time', () => {
    expect(run({ start: '09:00' }).reasonCode).toBe('past_time');
  });
  test('invalid_time is checked before past_time, past_time before too_long', () => {
    expect(run({ start: '08:00', durationMinutes: '0' }).reasonCode).toBe('invalid_time');
    expect(run({ start: '08:00', durationMinutes: '121' }).reasonCode).toBe('past_time');
  });
  test('too_long before room_blocked, room_blocked before overlap', () => {
    expect(run({ durationMinutes: '121', roomBlocked: true }).reasonCode).toBe('too_long');
    expect(run({ start: '10:30', roomBlocked: true }).reasonCode).toBe('room_blocked');
  });
  test('a request that touches B1 at its end is available (11:00-12:00)', () => {
    expect(run({ start: '11:00' }).reasonCode).toBe('available');
  });
  test('a malformed time is invalid_time', () => {
    expect(validateRequest({ start: '25:00', durationMinutes: 30, now: '09:00' })).toEqual({ ok: false, reasonCode: 'invalid_time' });
  });
});

// Issue #9: regression test for the 121-minute message (Issue #8). It fails if the code or the message changes.
describe('Week 13 regression, 121 minutes', () => {
  test('C3: 121 minutes is too_long and says the limit', () => {
    const d = run({ durationMinutes: '121' });
    expect(d).toMatchObject({ isAvailable: false, reasonCode: 'too_long', requestedMinutes: 121 });
    // AI review T1: pin the whole sentence, so any change to it fails this test.
    expect(messageFor(d)).toBe(
      '121 minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less, or split it into two bookings.',
    );
  });
  test('C3 boundary: 23:00 + 121 min ends after 24:00, so it stays invalid_time with the old message', () => {
    // AI review T2: the new field and message belong to too_long only.
    const d = run({ start: '23:00', durationMinutes: '121' });
    expect(d).toEqual({ isAvailable: false, reasonCode: 'invalid_time' });
    expect(messageFor(d)).toBe('Enter a duration from 1 to 120 minutes, as a whole number, that ends by 24:00.');
  });
  test('C2: 120 minutes, the limit, is still available', () => {
    expect(run({ durationMinutes: '120' })).toMatchObject({ isAvailable: true, reasonCode: 'available' });
  });
  test('C3: the change leaves the bookings unchanged', () => {
    run({ durationMinutes: '121' });
    expect(JSON.stringify(BOOKINGS)).toBe(snapshot);
  });
});
