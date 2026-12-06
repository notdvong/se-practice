import type { Booking } from './booking';

/** The fixed, fictional data of the Week 12 contract (README §3.1). A check only reads it. */
export const ROOM_LABEL = 'Room A-101';

export type NamedBooking = Booking & { id: 'B1' | 'B2'; label: string };

export const BOOKINGS: readonly NamedBooking[] = Object.freeze([
  Object.freeze({ id: 'B1', label: 'Seminar session', start: 600, end: 660 }), // 10:00-11:00
  Object.freeze({ id: 'B2', label: 'Study group', start: 840, end: 900 }), // 14:00-15:00
] as NamedBooking[]);
