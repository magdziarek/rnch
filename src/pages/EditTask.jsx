import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getEntry, getTask, updateEntry } from "../api.js";
import PaperPage from "../components/PaperPage.jsx";
import VariableFields from "../components/VariableFields.jsx";
import { buildValues } from "../variables.js";

// Edits one logged entry (an instance of a task with its registered values).
export default function EditTask() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [entry, setEntry] = useState(undefined);
  const [task, setTask] = useState(null);
  const [values, setValues] = useState({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getEntry(id).then(async (found) => {
      setEntry(found);
      if (!found) return;
      setTask(await getTask(found.taskId));
      setValues(
        Object.fromEntries(
          Object.entries(found.values ?? {}).map(([k, v]) => [k, String(v)]),
        ),
      );
    });
  }, [id]);

  const variables = task?.variables ?? [];
  const isEmpty = variables.every((v) => (values[v.key] ?? "").trim() === "");
  const backTo = entry?.date ? `/?date=${entry.date}` : "/";

  function edited(key, value) {
    setValues((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (isEmpty || saving) return;
    setSaving(true);
    await updateEntry(id, buildValues(variables, values));
    navigate(backTo);
  }

  return (
    <PaperPage
      footer={
        task && (
          <button
            type="submit"
            form="edit-entry"
            className="button"
            disabled={isEmpty || saving}
          >
            {saving ? "Saving…" : "Save"}
          </button>
        )
      }
    >
      <header className="sheet-header">
        <Link to={backTo} className="back" aria-label="Back">
          ‹
        </Link>
        <h1>{task?.name ?? (entry === null ? "Not found" : "")}</h1>
      </header>

      {entry === null ? (
        <main className="sheet-body">
          <p className="calendar-empty">This entry doesn't exist.</p>
        </main>
      ) : (
        <form className="sheet-body" id="edit-entry" onSubmit={handleSubmit}>
          <VariableFields
            variables={variables}
            values={values}
            onChange={edited}
          />
        </form>
      )}
    </PaperPage>
  );
}
