import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { addEntry, getEntries, getProject } from "../api.js";
import PaperPage from "../components/PaperPage.jsx";

export default function Project() {
  const { id } = useParams();
  const [project, setProject] = useState(undefined);
  const [hayBales, setHayBales] = useState("");
  const [mileage, setMileage] = useState("");
  const [saving, setSaving] = useState(null); // 'hayBales' | 'mileage' | null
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

  async function handleAdd(field, value, reset) {
    if (value === "") return;
    setSaving(field);
    const entry = await addEntry(id, { [field]: Number(value) });
    setEntries((prev) => [...prev, entry]);
    setSaving(null);
    reset("");
    setNotice(field === "hayBales" ? "Hay bales added." : "Mileage added.");
  }

  function downloadReport() {
    if (!project || entries.length === 0) return;

    const headers = ["Date", "Hay Bales", "Mileage"];
    const rows = entries.map((entry) => [
      new Date(entry.createdAt).toLocaleDateString(),
      entry.hayBales ?? "",
      entry.mileage ?? "",
    ]);

    const csv = [headers, ...rows]
      .map((row) => row.map((cell) => `"${cell}"`).join(","))
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `${project.name}-ledger-${new Date().toISOString().split("T")[0]}.csv`;
    link.click();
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
        <main className="sheet-body">
          <div className="field">
            <label htmlFor="hay-bales">Add hay bales</label>
            <div className="input-row">
              <input
                id="hay-bales"
                type="number"
                inputMode="numeric"
                min="0"
                step="1"
                value={hayBales}
                onChange={(e) => {
                  setHayBales(e.target.value);
                  setNotice("");
                }}
              />
              <button
                type="button"
                className="button button-small"
                disabled={hayBales === "" || saving !== null || !project}
                onClick={() => handleAdd("hayBales", hayBales, setHayBales)}
              >
                {saving === "hayBales" ? "…" : "Add"}
              </button>
            </div>
          </div>

          <div className="field">
            <label htmlFor="mileage">Add mileage</label>
            <div className="input-row">
              <input
                id="mileage"
                type="number"
                inputMode="decimal"
                min="0"
                step="any"
                value={mileage}
                onChange={(e) => {
                  setMileage(e.target.value);
                  setNotice("");
                }}
              />
              <button
                type="button"
                className="button button-small"
                disabled={mileage === "" || saving !== null || !project}
                onClick={() => handleAdd("mileage", mileage, setMileage)}
              >
                {saving === "mileage" ? "…" : "Add"}
              </button>
            </div>
          </div>

          {notice && (
            <p className="notice" role="status">
              {notice}
            </p>
          )}

          <section className="ledger" aria-label="Ledger">
            <h2>Ledger</h2>
            <dl>
              <div>
                <dt>Hay bales</dt>
                <dd>{totals.hayBales}</dd>
              </div>
              <div>
                <dt>Mileage</dt>
                <dd>{Math.round(totals.mileage * 100) / 100}</dd>
              </div>
            </dl>
          </section>
          <button
            type="button"
            className="button"
            disabled={entries.length === 0}
            onClick={downloadReport}
          >
            Download report
          </button>
        </main>
      )}
    </PaperPage>
  );
}
