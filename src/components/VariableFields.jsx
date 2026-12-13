export default function VariableFields({ variables, values, onChange }) {
  return variables.map((v) => (
    <div className="field" key={v.key}>
      <label htmlFor={`var-${v.key}`}>{v.label}</label>
      {v.type === "text" ? (
        <textarea
          id={`var-${v.key}`}
          rows={5}
          value={values[v.key] ?? ""}
          onChange={(e) => onChange(v.key, e.target.value)}
        />
      ) : (
        <input
          id={`var-${v.key}`}
          type="number"
          inputMode="decimal"
          min="0"
          step="any"
          value={values[v.key] ?? ""}
          onChange={(e) => onChange(v.key, e.target.value)}
        />
      )}
    </div>
  ));
}
