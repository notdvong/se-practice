# Smart Campus Room Availability Checker

A small React + TypeScript page that tells a student whether the fictional Room A-101 is free for a
start time and a duration. It checks a fixed, fictional list of two bookings (B1 10:00-11:00,
B2 14:00-15:00), answers Available or Unavailable with one of six reason codes, and never saves or
changes a booking.

## Requirements

- Node.js 20 or newer (CI uses Node 22) and npm.

## Set up and run

```text
npm install        # install the pinned versions in package.json
npm run dev        # start the page; open the URL Vite prints (http://localhost:5173)
```

## Checks

```text
npm run test:unit  # Vitest, verbose: booking, contract and explain tests
npx tsc --noEmit   # type check
npm run build      # type check + production build into dist/
npm audit          # dependency audit
```

## Layout

| Path | What it does |
| --- | --- |
| `src/main.tsx` | entry point: mounts `App` |
| `src/App.tsx` | the page: form, result card, booking list |
| `src/validation.ts` | parses the form values and validates them with the first three rules |
| `src/rules.ts` | the availability rules, one object per rule, in order |
| `src/availability.ts` | the six reason codes and the two entry points that apply the rules |
| `src/booking.ts` | the older `canBook()` interface over the same rules |
| `src/bookings.ts` | the fixed fictional bookings B1 and B2 |
| `src/messages.ts` | the sentence shown for each reason code |
| `src/explain.ts` | optional plain-language explanation through a mock adapter, with a deterministic fallback |
| `src/*.test.ts` | the tests |

All data is fictional. There is no login, database or server.
