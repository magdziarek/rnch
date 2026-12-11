// Mock backend. Functions are async and add a short delay so swapping in
// real fetch() calls later won't change how the pages use them.
// Data lives in localStorage so it survives page reloads.

const STORAGE_KEY = 'rnch.mockdb';
const DELAY_MS = 200;

const seed = {
  projects: [{ id: 'grymsheden', name: 'Grymsheden', location: '' }],
  entries: [],
};

function load() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? structuredClone(seed);
  } catch {
    return structuredClone(seed);
  }
}

function save(db) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
}

const wait = () => new Promise((resolve) => setTimeout(resolve, DELAY_MS));

export async function getProjects() {
  await wait();
  return load().projects;
}

export async function getProject(id) {
  await wait();
  return load().projects.find((p) => p.id === id) ?? null;
}

export async function createProject({ name, location }) {
  await wait();
  const db = load();
  const project = { id: crypto.randomUUID(), name, location };
  db.projects.push(project);
  save(db);
  return project;
}

export async function addEntry(projectId, { hayBales, mileage, comment }) {
  await wait();
  const db = load();
  const entry = {
    id: crypto.randomUUID(),
    projectId,
    hayBales,
    mileage,
    comment,
    createdAt: new Date().toISOString(),
  };
  db.entries.push(entry);
  save(db);
  return entry;
}

export async function getEntries(projectId) {
  await wait();
  return load().entries.filter((e) => e.projectId === projectId);
}
