import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import PaperPage from '../components/PaperPage.jsx';
import { parseDateKey, toDateKey } from '../dates.js';

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export default function Calendar() {
  const [params] = useSearchParams();
  const selected = parseDateKey(params.get('date')) ?? new Date();
  const [cursor, setCursor] = useState(
    () => new Date(selected.getFullYear(), selected.getMonth(), 1),
  );

  const year = cursor.getFullYear();
  const month = cursor.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const leadingBlanks = (new Date(year, month, 1).getDay() + 6) % 7; // weeks start on Monday
  const selectedKey = toDateKey(selected);
  const todayKey = toDateKey(new Date());

  const shiftMonth = (delta) => setCursor(new Date(year, month + delta, 1));

  return (
    <PaperPage>
      <header className="sheet-header">
        <Link to={`/?date=${selectedKey}`} className="back" aria-label="Back">
          ‹
        </Link>
        <h1>Calendar</h1>
      </header>

      <main className="sheet-body">
        <div className="month-nav">
          <button type="button" className="month-nav-button" aria-label="Previous month" onClick={() => shiftMonth(-1)}>
            ‹
          </button>
          <h2 className="month-title" aria-live="polite">
            {cursor.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}
          </h2>
          <button type="button" className="month-nav-button" aria-label="Next month" onClick={() => shiftMonth(1)}>
            ›
          </button>
        </div>

        <div className="month-grid" role="grid">
          {WEEKDAYS.map((d) => (
            <span key={d} className="month-weekday" role="columnheader">{d}</span>
          ))}
          {Array.from({ length: leadingBlanks }, (_, i) => (
            <span key={`blank-${i}`} />
          ))}
          {Array.from({ length: daysInMonth }, (_, i) => {
            const day = i + 1;
            const key = toDateKey(new Date(year, month, day));
            const classes = ['month-day'];
            if (key === todayKey) classes.push('is-today');
            if (key === selectedKey) classes.push('is-selected');
            return (
              <Link
                key={key}
                to={`/?date=${key}`}
                className={classes.join(' ')}
                aria-current={key === selectedKey ? 'date' : undefined}
              >
                {day}
              </Link>
            );
          })}
        </div>
      </main>
    </PaperPage>
  );
}
