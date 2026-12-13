import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { createTask, getTasks } from "../api.js";
import PaperPage from "../components/PaperPage.jsx";
import VariablePicker from "../components/VariablePicker.jsx";
import { collectVariables } from "../variables.js";

export default function ConfigureTask() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [tasks, setTasks] = useState([]);
  const [task, setTask] = useState("");
  const [variables, setVariables] = useState([]);
  const [variableOptions, setVariableOptions] = useState(() =>
    collectVariables([]),
  );

  useEffect(() => {
    getTasks().then((projects) => {
      setTasks(
        [...new Set(projects.map((p) => p.group?.trim()).filter(Boolean))].sort(
          (a, b) => a.localeCompare(b),
        ),
      );
      setVariableOptions(collectVariables(projects));
    });
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    if (variables.length === 0) return;
    await createTask({ name: name.trim(), group: task.trim(), variables });
    navigate("/");
  }

  return (
    <PaperPage
      footer={
        <button
          type="submit"
          form="add-task"
          className="button"
          disabled={variables.length === 0}
        >
          Save task
        </button>
      }
    >
      <header className="sheet-header">
        <Link to="/" className="back" aria-label="Back">
          ‹
        </Link>
        <h1>New task</h1>
      </header>

      <form className="sheet-body" id="add-task" onSubmit={handleSubmit}>
        <label className="field">
          <span>Task name</span>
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
            value={task}
            onChange={(e) => setTask(e.target.value)}
            required
            list="task-options"
            autoComplete="off"
            placeholder="Type or choose a group"
          />
          <datalist id="task-options">
            {tasks.map((g) => (
              <option key={g} value={g} />
            ))}
          </datalist>
        </label>
        <VariablePicker
          value={variables}
          onChange={setVariables}
          options={variableOptions}
        />
      </form>
    </PaperPage>
  );
}
