// A variable is { key, label, type } where type is 'number' or 'text'.
export const PREDEFINED_VARIABLES = [
  { key: "hours", label: "Hours", type: "number" },
  { key: "mileage", label: "Mileage", type: "number" },
  { key: "hayBales", label: "Hay bales", type: "number" },
  { key: "comment", label: "Comment", type: "text" },
];

export function buildValues(variables, raw) {
  const values = {};
  for (const v of variables) {
    const text = (raw[v.key] ?? "").trim();
    if (text !== "") values[v.key] = v.type === "number" ? Number(text) : text;
  }
  return values;
}

export function createVariable(label, type) {
  const slug = label
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return { key: `custom-${slug || crypto.randomUUID()}`, label, type };
}

// Predefined variables plus any custom ones already used by existing tasks.
export function collectVariables(tasks) {
  const byKey = new Map(PREDEFINED_VARIABLES.map((v) => [v.key, v]));
  for (const task of tasks) {
    for (const v of task.variables ?? []) {
      if (!byKey.has(v.key)) byKey.set(v.key, v);
    }
  }
  return [...byKey.values()];
}
