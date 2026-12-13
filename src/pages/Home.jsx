import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { addEntry, getTasks } from "../api.js";
import { useNavigate } from "react-router-dom";
import PaperPage from "../components/PaperPage.jsx";
import HamburgerMenu from "../components/HamburgerMenu.jsx";
import { parseDateKey, toDateKey } from "../dates.js";

export default function Home() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const [tasks, setTasks] = useState(null);
  const [taskId, setTaskId] = useState("");
  const [values, setValues] = useState({});
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState("");
  const [date, setDate] = useState(
    () => parseDateKey(params.get("date")) ?? new Date(),
  );
  const dateInput = useRef(null);

  useEffect(() => {
    getTasks().then(setTasks);
  }, []);

  const task = tasks?.find((t) => t.id === taskId);
  const variables = task ? task.variables : [];
  const isEmpty = variables.every((v) => (values[v.key] ?? "").trim() === "");

  function handleDateChange(e) {
    const next = parseDateKey(e.target.value);
    if (next) setDate(next);
  }

  function handleTaskChange(e) {
    setTaskId(e.target.value);
    setValues({});
    setNotice("");
  }

  function edited(key) {
    return (e) => {
      setValues((prev) => ({ ...prev, [key]: e.target.value }));
      setNotice("");
    };
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!task || isEmpty || saving) return;
    setSaving(true);
    const entry = {};
    for (const v of variables) {
      const raw = (values[v.key] ?? "").trim();
      if (raw !== "") entry[v.key] = v.type === "number" ? Number(raw) : raw;
    }
    await addEntry(task.id, entry, toDateKey(date));
    setSaving(false);
    setValues({});
    setNotice("Saved.");
  }

  const weekday = date.toLocaleDateString("en-GB", { weekday: "long" });
  const monthYear = date.toLocaleDateString("en-GB", {
    month: "long",
    year: "numeric",
  });

  return (
    <PaperPage>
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
            aria-label={`${date.toLocaleDateString("en-GB", { dateStyle: "full" })}. Change date`}
            value={toDateKey(date)}
            onChange={handleDateChange}
            onClick={() => dateInput.current?.showPicker?.()}
          />
        </div>
      </header>

      <main className="calendar-body">
        <h2 className="calendar-heading">
          <label htmlFor="task-select">Tasks</label>
        </h2>
        {!tasks ? (
          <>
            <p className="calendar-empty">No tasks yet. Add your first one.</p>
            <a
              href="/task/new"
              className="button"
              onClick={(e) => {
                e.preventDefault();
                navigate("/tasks/new");
              }}
            >
              Add task
            </a>
          </>
        ) : (
          <div className="calendar-select-wrap">
            <select
              id="task-select"
              className="calendar-select"
              value={taskId}
              onChange={handleTaskChange}
            >
              <option value="" disabled>
                Choose a task…
              </option>
              {tasks.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
            <span className="chevron calendar-select-arrow" aria-hidden="true">
              ›
            </span>
          </div>
        )}

        {task && (
          <form className="task-form" onSubmit={handleSubmit}>
            {variables.map((v) => (
              <div className="field" key={v.key}>
                <label htmlFor={`var-${v.key}`}>{v.label}</label>
                {v.type === "text" ? (
                  <textarea
                    id={`var-${v.key}`}
                    rows={5}
                    value={values[v.key] ?? ""}
                    onChange={edited(v.key)}
                  />
                ) : (
                  <input
                    id={`var-${v.key}`}
                    type="number"
                    inputMode="decimal"
                    min="0"
                    step="any"
                    value={values[v.key] ?? ""}
                    onChange={edited(v.key)}
                  />
                )}
              </div>
            ))}
            <button
              type="submit"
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
      </main>
    </PaperPage>
  );
}
