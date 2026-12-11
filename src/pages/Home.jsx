import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { getProjects } from '../api.js';
import PaperPage from '../components/PaperPage.jsx';
import HamburgerMenu from '../components/HamburgerMenu.jsx';
import { parseDateKey, toDateKey } from '../dates.js';

export default function Home() {
  const [params] = useSearchParams();
  const [projects, setProjects] = useState(null);
  const [date, setDate] = useState(() => parseDateKey(params.get('date')) ?? new Date());
  const dateInput = useRef(null);

  useEffect(() => {
    getProjects().then(setProjects);
  }, []);

  function handleDateChange(e) {
    const next = parseDateKey(e.target.value);
    if (next) setDate(next);
  }

  const weekday = date.toLocaleDateString('en-GB', { weekday: 'long' });
  const monthYear = date.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });

  return (
    <PaperPage footer={<Link to="/projects/new" className="button">Add project</Link>}>
      <HamburgerMenu date={date} />
      <header className="calendar-date">
        <div className="calendar-picker">
          <p className="calendar-month">{monthYear}</p>
          <h1>
            <span className="calendar-day">{date.getDate()}</span>
          </h1>
          <p className="calendar-weekday">{weekday}</p>
          <input
            ref={dateInput}
            type="date"
            className="calendar-picker-input"
            aria-label={`${date.toLocaleDateString('en-GB', { dateStyle: 'full' })}. Change date`}
            value={toDateKey(date)}
            onChange={handleDateChange}
            onClick={() => dateInput.current?.showPicker?.()}
          />
        </div>
      </header>

      <main className="calendar-body">
        <h2 className="calendar-heading">Projects</h2>
        {projects === null ? (
          <p className="calendar-empty">Loading…</p>
        ) : projects.length === 0 ? (
          <p className="calendar-empty">No projects yet. Add your first one.</p>
        ) : (
          <ul className="calendar-list">
            {projects.map((p) => (
              <li key={p.id}>
                <Link to={`/projects/${p.id}`} className="calendar-item">
                  <span className="calendar-item-text">
                    <span className="calendar-item-name">{p.name}</span>
                    {p.location && <span className="calendar-item-location">{p.location}</span>}
                  </span>
                  <span className="chevron" aria-hidden="true">›</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </main>
    </PaperPage>
  );
}
