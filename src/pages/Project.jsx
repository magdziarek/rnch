import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { addEntry, getEntries, getProject } from "../api.js";
import PaperPage from "../components/PaperPage.jsx";

export default function Project() {
  const { id } = useParams();
  const [project, setProject] = useState(undefined);
  const [hayBales, setHayBales] = useState("");
  const [mileage, setMileage] = useState("");
  const [comment, setComment] = useState("");
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState("");
  const [entries, setEntries] = useState([]);

  useEffect(() => {
    getProject(id).then(setProject);
    getEntries(id).then(setEntries);
  }, [id]);

  const totals = entries.reduce(
    (sum, e) => ({
      hayBales: sum.hayBales + (e.hayBales ?? 0),
      mileage: sum.mileage + (e.mileage ?? 0),
    }),
    { hayBales: 0, mileage: 0 },
  );

  const isEmpty = hayBales === "" && mileage === "" && comment.trim() === "";

  async function handleSubmit(e) {
    e.preventDefault();
    if (isEmpty || saving) return;
    setSaving(true);
    const entry = await addEntry(id, {
      hayBales: hayBales === "" ? undefined : Number(hayBales),
      mileage: mileage === "" ? undefined : Number(mileage),
      comment: comment.trim() || undefined,
    });
    setEntries((prev) => [...prev, entry]);
    setSaving(false);
    setHayBales("");
    setMileage("");
    setComment("");
    setNotice("Saved.");
  }

  function edited(setter) {
    return (e) => {
      setter(e.target.value);
      setNotice("");
    };
  }

  return (
    <PaperPage>
      <header className="sheet-header">
        <Link to="/" className="back" aria-label="Back">
          ‹
        </Link>
        <h1>{project?.name ?? (project === null ? "Not found" : "")}</h1>
      </header>

      {project === null ? (
        <main className="sheet-body">
          <p className="calendar-empty">This project doesn't exist.</p>
        </main>
      ) : (
        <form className="sheet-body" id="add-entry" onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="hay-bales">Hay bales</label>
            <input
              id="hay-bales"
              type="number"
              inputMode="numeric"
              min="0"
              step="1"
              value={hayBales}
              onChange={edited(setHayBales)}
            />
          </div>

          <div className="field">
            <label htmlFor="mileage">Mileage</label>
            <input
              id="mileage"
              type="number"
              inputMode="decimal"
              min="0"
              step="any"
              value={mileage}
              onChange={edited(setMileage)}
            />
          </div>

          <div className="field">
            <label htmlFor="comment">Comment</label>
            <textarea
              id="comment"
              rows={5}
              value={comment}
              onChange={edited(setComment)}
            />
          </div>
          <button
            type="submit"
            form="add-entry"
            className="button"
            disabled={isEmpty || saving}
          >
            {saving ? "Saving…" : "Save"}
          </button>

          {notice && (
            <p className="notice" role="status">
              {notice}
            </p>
          )}
        </form>
      )}
    </PaperPage>
  );
}
