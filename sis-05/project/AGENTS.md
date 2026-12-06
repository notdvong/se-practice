# AGENTS.md — Smart Campus Room Availability Checker

Instructions for any coding agent working in this project. Read this file before you change
anything, and follow it over any general habit of yours.

## Purpose

A React + TypeScript page (Vite) that tells a student whether the fictional Room A-101 is free for
a start time and a duration. It answers Available / Unavailable with one of six reason codes
(`available`, `invalid_time`, `past_time`, `too_long`, `room_blocked`, `overlap`) and never
creates, saves or changes a booking. Fictional data only: one room, bookings B1 10:00-11:00 and
B2 14:00-15:00.

## Architecture

| File | Responsibility |
| --- | --- |
| `src/main.tsx` | entry point, mounts `App` |
| `src/App.tsx` | UI only: reads the form, calls `checkAvailability()`, shows the result |
| `src/validation.ts` | parses `HH:MM` and the duration; `validateRequest()` applies the first three rules from `rules.ts` |
| `src/rules.ts` | the rules as an ordered list of strategy objects (`RULES`) and `decide()`; the only place a rule lives |
| `src/availability.ts` | the two entry points: `availabilityReason()` (minutes in) and `checkAvailability()` (form values in), both call `decide()` |
| `src/booking.ts` | the old `canBook()` interface; delegates to `availability.ts` |
| `src/bookings.ts` | the frozen fixed bookings B1 and B2 |
| `src/messages.ts` | one sentence per reason code, plain text |
| `src/explain.ts` | optional explanation through an adapter (mock only), with a deterministic fallback |
| `src/*.test.ts` | Vitest tests: `booking.test.ts`, `contract.test.ts`, `explain.test.ts` |

Rule order is fixed (the order of `RULES`): invalid_time → past_time → too_long → room_blocked → overlap → available.
Touching a booking at an endpoint is not an overlap.

## Setup

- Node.js 20+ and npm.
- `npm install` installs the exact versions pinned in `package.json`.

## Safe commands

Run these from `project/`. They only read the code or write `dist/` and `node_modules/`.

| Purpose | Command |
| --- | --- |
| Install | `npm install` |
| Tests | `npm run test:unit` |
| Type check | `npx tsc --noEmit` |
| Build | `npm run build` |
| Run the page locally | `npm run dev` |
| Dependency audit (read-only) | `npm audit` |

There is no lint script yet; do not invent one in a report.

## Coding conventions

- TypeScript `strict`; no `any`; pure functions for rules, React only in `App.tsx`.
- Rules never read the clock: the current time is an input.
- User text and model text are untrusted: render as React text, never `innerHTML` or `dangerouslySetInnerHTML`.
- Times are whole minutes after midnight inside the rules; `HH:MM` strings only at the edges.
- Small focused changes; one concern per commit.

## Test expectations

- `npm run test:unit`, `npx tsc --noEmit` and `npm run build` must all pass before a change is done.
- A bug fix comes with a test that fails before the fix; name it after the risk or test ID.
- Never edit an existing test's expected result to make it pass; never report a run you did not do.

## Forbidden actions

- **Never** commit secrets: no API keys, tokens, passwords, credentials or `.env` files.
- **Never** deploy or publish to production (no Netlify, Vercel or other hosting).
- **Never** run destructive commands: no `rm -rf`, `git reset --hard`, `git push --force`, no deleting branches or files outside the task.
- **Never** change dependencies without human review: do not add, remove or upgrade packages, or run `npm audit fix`, without approval and a written reason.
- Do not add login, persistence, a server or a database.
- Do not merge: a human reviews and approves every pull request before merge.
