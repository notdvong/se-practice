// Runs the seven cases C1-C7 of week-13/README.md section 3.4 against the app's own code and prints
// the reason code and the message the student sees. Used by .github/workflows/week-13.yml.
import { checkAvailability } from '../../week-13/app/src/availability';
import { messageFor } from '../../week-13/app/src/messages';
import { BOOKINGS, ROOM_LABEL } from '../../week-13/app/src/bookings';

const before = JSON.stringify(BOOKINGS);
const cases: [string, string, string, boolean][] = [
  ['C1', '11:30', '0', false], ['C2', '11:30', '120', false], ['C3', '11:30', '121', false],
  ['C4', '10:30', '60', false], ['C5', '11:30', '60', true], ['C6', '13:00', '60', false],
];
for (const [id, start, dur, blocked] of cases) {
  const d = checkAvailability({ start, durationMinutes: dur, now: '09:00', roomBlocked: blocked }, BOOKINGS);
  console.log(`${id} | ${start}, ${dur} min${blocked ? ', blocked' : ''} | ${d.reasonCode} | ${messageFor(d, ROOM_LABEL)}`);
}
const after = JSON.stringify(BOOKINGS);
console.log(`C7 | run C1-C6, compare bookings | ${after === before ? 'unchanged' : 'CHANGED'} | ${BOOKINGS.map((b) => b.id + ' ' + b.start + '-' + b.end).join(', ')}`);
