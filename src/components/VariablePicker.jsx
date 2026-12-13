import { useState } from "react";
import { createVariable } from "../variables.js";

export default function VariablePicker({ value, onChange, options }) {
  const [text, setText] = useState("");
  const [type, setType] = useState("number");

  const selectedKeys = new Set(value.map((v) => v.key));
  const available = options.filter((v) => !selectedKeys.has(v.key));
  const label = text.trim();
  const known = options.find(
    (v) => v.label.toLowerCase() === label.toLowerCase(),
  );

  const add = (variable) => onChange([...value, variable]);
  const remove = (key) => onChange(value.filter((v) => v.key !== key));

  function addTyped() {
    if (!label) return;
    if (!known || !selectedKeys.has(known.key)) {
      add(known ?? createVariable(label, type));
    }
    setText("");
  }

  return (
    <div className="variable-picker">
      <span className="variable-picker-title">Variables to register</span>

      {value.length === 0 ? (
        <p className="variable-hint">None chosen yet.</p>
      ) : (
        <ul className="chip-list" aria-label="Chosen variables">
          {value.map((v) => (
            <li key={v.key} className="chip chip-selected">
              {v.label}
              <button
                type="button"
                className="chip-remove"
                aria-label={`Remove ${v.label}`}
                onClick={() => remove(v.key)}
              >
                ×
              </button>
            </li>
          ))}
        </ul>
      )}

      {available.length > 0 && (
        <ul className="chip-list" aria-label="Available variables">
          {available.map((v) => (
            <li key={v.key}>
              <button
                type="button"
                className="chip chip-option"
                onClick={() => add(v)}
              >
                + {v.label}
              </button>
            </li>
          ))}
        </ul>
      )}

      <div className="variable-new">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              addTyped();
            }
          }}
          aria-label="New variable name"
          placeholder="Add your own, e.g. Fuel used"
          autoComplete="off"
        />
        {label && !known && (
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            aria-label="Variable type"
          >
            <option value="number">Number</option>
            <option value="text">Text</option>
          </select>
        )}
        <button
          type="button"
          className="button button-small"
          disabled={!label || (known && selectedKeys.has(known.key))}
          onClick={addTyped}
        >
          Add
        </button>
      </div>
    </div>
  );
}
