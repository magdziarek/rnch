// Mock backend. Functions are async and add a short delay so swapping in
// real fetch() calls later won't change how the pages use them.
// Data lives in localStorage so it survives page reloads.

const STORAGE_KEY = "rnch1.mockdb";
const DELAY_MS = 200;

function load() {
  const stored = JSON.parse(localStorage.getItem(STORAGE_KEY));
  return stored || { tasks: [], entries: [] };
}

function save(db) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
}

const wait = () => new Promise((resolve) => setTimeout(resolve, DELAY_MS));

export async function getTasks() {
  await wait();
  return load().tasks;
}

export async function getTask(id) {
  await wait();
  return load().tasks.find((p) => p.id === id) ?? null;
}

export async function createTask({ name, group, variables }) {
  await wait();
  const db = load();
  const task = { id: crypto.randomUUID(), name, group, variables };
  db.tasks.push(task);
  save(db);
  return task;
}

export async function addEntry(taskId, values, date) {
  await wait();
  const db = load();
  const entry = {
    id: crypto.randomUUID(),
    taskId,
    values,
    date,
    createdAt: new Date().toISOString(),
  };
  db.entries.push(entry);
  save(db);
  return entry;
}

export async function getEntries(taskId) {
  await wait();
  return load().entries.filter((e) => e.taskId === taskId);
}

export async function getEntry(id) {
  await wait();
  return load().entries.find((e) => e.id === id) ?? null;
}

export async function updateEntry(id, values) {
  await wait();
  const db = load();
  const entry = db.entries.find((e) => e.id === id);
  if (!entry) return null;
  entry.values = values;
  save(db);
  return entry;
}

export async function getEntriesForDate(date) {
  await wait();
  return load().entries.filter((e) => e.date === date);
}
