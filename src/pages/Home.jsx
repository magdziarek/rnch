import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getProjects } from '../api.js';

export default function Home() {
  const [projects, setProjects] = useState(null);

  useEffect(() => {
    getProjects().then(setProjects);
  }, []);

  return (
    <div className="page">
      <header className="header">
        <h1>Projects</h1>
      </header>

      <main className="content">
        {projects === null ? (
          <p className="empty">Loading…</p>
        ) : projects.length === 0 ? (
          <p className="empty">No projects yet. Add your first one.</p>
        ) : (
          <ul className="project-list">
            {projects.map((p) => (
              <li key={p.id}>
                <Link to={`/projects/${p.id}`} className="card card-link">
                  <div>
                    <h2>{p.name}</h2>
                    {p.location && <p>{p.location}</p>}
                  </div>
                  <span className="chevron" aria-hidden="true">›</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </main>

      <footer className="footer">
        <Link to="/projects/new" className="button">Add project</Link>
      </footer>
    </div>
  );
}
