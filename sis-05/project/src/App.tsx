import { useMemo, useRef, useState, type FormEvent } from 'react';
import { checkAvailability, type Decision } from './availability';
import { BOOKINGS, ROOM_LABEL } from './bookings';
import { formatTime, messageFor } from './messages';
import { explainAvailability, mockAdapter, mockFailingAdapter, type ExplainInput, type ExplainResult } from './explain';

/**
 * Part 3 of 3 — the UI display. It reads the form, calls checkAvailability() and shows
 * isAvailable, reasonCode and message as plain React text (never innerHTML).
 */

export default function App() {
  const [start, setStart] = useState('11:30');
  const [durationMinutes, setDurationMinutes] = useState('60');
  const [now, setNow] = useState('09:00');
  const [blocked, setBlocked] = useState(false);
  const [result, setResult] = useState<'idle' | 'available' | 'unavailable'>('idle');
  const [decision, setDecision] = useState<Decision | null>(null);
  const [message, setMessage] = useState('Choose a start time and a duration, then check availability.');
  // The request the checker decided on. The explanation always describes this, never the live form values.
  const [decided, setDecided] = useState<ExplainInput | null>(null);
  const [simulateFailure, setSimulateFailure] = useState(false);
  const [explaining, setExplaining] = useState(false);
  const [explanation, setExplanation] = useState<ExplainResult | null>(null);
  const explainRun = useRef(0);

  const bookings = useMemo(() => BOOKINGS, []);

  function runCheck(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const outcome = checkAvailability({ start, durationMinutes, now, roomBlocked: blocked }, bookings);
    const { isAvailable, reasonCode, interval } = outcome;

    // A new check invalidates any earlier explanation, including one still being requested.
    explainRun.current += 1;
    setExplaining(false);
    setExplanation(null);
    // The explanation needs a readable interval; for invalid input the button stays disabled.
    setDecided(interval ? { roomLabel: ROOM_LABEL, start: formatTime(interval.start), end: formatTime(interval.end), isAvailable, reasonCode } : null);
    setDecision(outcome);
    setResult(isAvailable ? 'available' : 'unavailable');
    setMessage(messageFor(outcome, ROOM_LABEL));
  }

  async function explainDecision() {
    if (!decided) return;
    const run = ++explainRun.current;
    setExplaining(true);
    const outcome = await explainAvailability(decided, simulateFailure ? mockFailingAdapter : mockAdapter);
    if (run !== explainRun.current) return; // a newer check or click replaced this request
    setExplanation(outcome);
    setExplaining(false);
  }

  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Smart Campus home">
          <span className="brand-mark">SC</span>
          <span>Smart Campus</span>
        </a>
        <span className="topbar-label">ROOM SERVICES</span>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <span className="eyebrow"><span className="status-dot" /> CAMPUS SPACE PLANNER</span>
          <h1>Find a room<br /><em>that works.</em></h1>
          <p className="intro">Check a room's availability before you plan your next study session.</p>
        </div>
        <div className="hero-card" aria-label="Room details">
          <div className="hero-card-icon">⌂</div>
          <div>
            <span className="mini-label">SELECTED SPACE</span>
            <h2>Room A-101</h2>
            <p>Academic Building · Level 1</p>
          </div>
          <span className="fictional-badge">Sample room</span>
        </div>
      </section>

      <section className="content-grid">
        <div className="panel booking-panel">
          <div className="panel-heading">
            <div>
              <span className="section-kicker">AVAILABILITY CHECK</span>
              <h2>Choose your time</h2>
            </div>
            <span className="step-pill">01 / 01</span>
          </div>

          <form onSubmit={runCheck} noValidate>
            <label className="field-label" htmlFor="now">Current time</label>
            <div className="input-wrap">
              <input id="now" type="time" value={now} onChange={(event) => setNow(event.target.value)} />
              <span className="input-hint">Used to prevent past requests</span>
            </div>

            <div className="time-row">
              <div>
                <label className="field-label" htmlFor="start">Start time</label>
                <input id="start" type="time" value={start} onChange={(event) => setStart(event.target.value)} />
              </div>
              <div className="time-arrow" aria-hidden="true">+</div>
              <div>
                <label className="field-label" htmlFor="duration">Duration (minutes)</label>
                <input id="duration" type="number" inputMode="numeric" step="1" value={durationMinutes} onChange={(event) => setDurationMinutes(event.target.value)} />
              </div>
            </div>

            <label className="blocked-toggle">
              <input type="checkbox" checked={blocked} onChange={(event) => setBlocked(event.target.checked)} />
              <span className="toggle-ui" />
              <span><strong>Room blocked for maintenance</strong><small>Use this to test an unavailable room.</small></span>
            </label>

            <button className="check-button" type="submit">Check availability <span aria-hidden="true">↗</span></button>
          </form>

          <div className={`result-card ${result}`} role="status" aria-live="polite">
            <span className="result-icon">{result === 'available' ? '✓' : result === 'unavailable' ? '!' : 'i'}</span>
            <div>
              <strong>{result === 'available' ? 'Available' : result === 'unavailable' ? 'Unavailable' : 'Ready when you are'}</strong>
              <p className="result-message">{message}</p>
              {decision && (
                <dl className="result-fields">
                  <div><dt>isAvailable</dt><dd id="out-isAvailable">{String(decision.isAvailable)}</dd></div>
                  <div><dt>reasonCode</dt><dd id="out-reasonCode"><code>{decision.reasonCode}</code></dd></div>
                </dl>
              )}
            </div>
          </div>

          <div className="explain-block">
            <div className="explain-actions">
              <button className="explain-button" type="button" onClick={explainDecision} disabled={!decided || explaining}>
                {explaining ? 'Explaining…' : 'Explain availability'}
              </button>
              <label className="explain-simulate">
                <input type="checkbox" checked={simulateFailure} onChange={(event) => setSimulateFailure(event.target.checked)} />
                <span>Simulate API failure</span>
              </label>
            </div>
            {explanation && (
              <div className={`explain-card ${explanation.source}`} role="status" aria-live="polite">
                {explanation.source === 'adapter' && (
                  <>
                    <span className="generated-label">Generated explanation (mock), not a booking decision</span>
                    <p>{explanation.explanation}</p>
                  </>
                )}
                {explanation.source === 'fallback' && (
                  <>
                    <span className="generated-label">Standard message: the generated explanation was not available, not a booking decision</span>
                    <p>{explanation.explanation}</p>
                  </>
                )}
                {explanation.source === 'rejected' && (
                  <>
                    <span className="generated-label">No explanation generated</span>
                    <p>The request could not be explained: {explanation.detail}.</p>
                  </>
                )}
              </div>
            )}
          </div>
        </div>

        <aside className="panel schedule-panel">
          <div className="panel-heading schedule-heading">
            <div>
              <span className="section-kicker">TODAY'S SAMPLE SCHEDULE</span>
              <h2>Existing bookings</h2>
            </div>
            <span className="calendar-icon">▦</span>
          </div>
          <p className="schedule-note">Fictional bookings for this demo room.</p>
          <div className="booking-list">
            {bookings.map((booking) => (
              <div className="booking-item" key={booking.id}>
                <span className="booking-time">{booking.id} · {formatTime(booking.start)} – {formatTime(booking.end)}</span>
                <div className="booking-detail"><span className="booking-bar" /><span>{booking.label}</span></div>
              </div>
            ))}
          </div>
          <div className="rule-note">
            <span className="rule-icon">✳</span>
            <p><strong>Good to know</strong>Give a start time and a duration of 1-120 minutes. A time that touches another booking is still allowed. Checking never changes these bookings.</p>
          </div>
        </aside>
      </section>

      <footer className="footer">
        <span>SMART CAMPUS · ROOM AVAILABILITY</span>
        <span>Demo prototype · No reservation is stored</span>
      </footer>
    </main>
  );
}
