import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { createProject, getProjects } from "../api.js";
import PaperPage from "../components/PaperPage.jsx";

export default function AddProject() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [groups, setGroups] = useState([]);

  useEffect(() => {
    getProjects().then((projects) => {
      const unique = new Set(projects.map((p) => p.location?.trim()).filter(Boolean));
      setGroups([...unique].sort((a, b) => a.localeCompare(b)));
    });
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    await createProject({ name: name.trim(), location: location.trim() });
    navigate("/");
  }

  return (
    <PaperPage
      footer={
        <button type="submit" form="add-project" className="button">
          Save project
        </button>
      }
    >
      <header className="sheet-header">
        <Link to="/" className="back" aria-label="Back">
          ‹
        </Link>
        <h1>New project</h1>
      </header>

      <form className="sheet-body" id="add-project" onSubmit={handleSubmit}>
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
          <span>Group</span>
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            required
            list="group-options"
            autoComplete="off"
            placeholder="Type or choose a group"
          />
          <datalist id="group-options">
            {groups.map((g) => (
              <option key={g} value={g} />
            ))}
          </datalist>
        </label>
      </form>
    </PaperPage>
  );
}
