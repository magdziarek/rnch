import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { createProject } from '../api.js';

export default function AddProject() {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    await createProject({ name: name.trim(), location: location.trim() });
    navigate('/');
  }

  return (
    <div className="page">
      <header className="header">
        <Link to="/" className="back" aria-label="Back">‹</Link>
        <h1>New project</h1>
      </header>

      <form className="content form" id="add-project" onSubmit={handleSubmit}>
        <label className="field">
          <span>Project name</span>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            autoFocus
            autoComplete="off"
          />
        </label>

        <label className="field">
          <span>Location</span>
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            required
            placeholder="e.g. North pasture"
          />
        </label>
      </form>

      <footer className="footer">
        <button type="submit" form="add-project" className="button">Save project</button>
      </footer>
    </div>
  );
}
