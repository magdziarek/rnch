// A variable is { key, label, type } where type is 'number' or 'text'.
export const PREDEFINED_VARIABLES = [
  { key: "hours", label: "Hours", type: "number" },
  { key: "mileage", label: "Mileage", type: "number" },
  { key: "hayBales", label: "Hay bales", type: "number" },
  { key: "comment", label: "Comment", type: "text" },
];

// Tasks created before variables existed have none stored.
export const LEGACY_VARIABLES = PREDEFINED_VARIABLES.filter((v) =>
  ["hayBales", "mileage", "comment"].includes(v.key),
);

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
