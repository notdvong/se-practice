# Smart Campus Room Availability Checker (Week 13)

A React + TypeScript page (Vite) that tells a student whether the fictional Room A-101 is free for a
requested start time and duration. The decision comes from deterministic code (`src/validation.ts`,
`src/availability.ts`); `src/messages.ts` turns it into the sentence the student sees. Bookings
B1 10:00-11:00 and B2 14:00-15:00 are fixed, fictional and only read.

## Set up

Needs Node.js 20 or newer (22 is used in CI).

```bash
cd week-13/app
npm install
```

## Run the tests

```bash
npm test                 # = npx vitest run
npm run test:unit        # the same, one line per test
```

## Run the page

```bash
npm run dev              # then open the address it prints, e.g. http://localhost:5173/
npm run build            # type check and production build into dist/
```

## Files

| Path | What it is |
| --- | --- |
| `src/validation.ts` | rules 1-3: input → minutes, `invalid_time` / `past_time` / `too_long` |
| `src/availability.ts` | rules 4-6: `room_blocked` / `overlap` / `available`; bookings are only read |
| `src/messages.ts` | the sentence for each reason code |
| `src/bookings.ts` | the fixed fictional bookings B1 and B2 |
| `src/App.tsx` | the page |
| `src/*.test.ts` | the Vitest suites |
