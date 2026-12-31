/**
 * J.R Trainer V8 — data access layer (safe scaffold)
 * This module is NOT connected to Supabase yet.
 * Keep V7 backend/table names and credentials out of this module.
 */
export const V8_DATA_MODE = "demo-local";

const STORAGE_KEY = "jr-trainer-v8-students-demo";

function readDemoStudents() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function writeDemoStudents(rows) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(rows));
}

function makeId() {
  return globalThis.crypto?.randomUUID?.() ??
    `demo-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

/**
 * Adapter contract to keep UI independent from storage.
 * Later replace this implementation with Supabase calls using v8_students
 * and trainer_id from the authenticated user session.
 */
export const studentsRepository = {
  async list() {
    return readDemoStudents().sort((a, b) =>
      (a.full_name || "").localeCompare(b.full_name || "", "pt")
    );
  },

  async get(id) {
    return readDemoStudents().find(row => row.id === id) ?? null;
  },

  async create(input) {
    const now = new Date().toISOString();
    const row = { ...input, id: makeId(), created_at: now, updated_at: now };
    writeDemoStudents([...readDemoStudents(), row]);
    return row;
  },

  async update(id, input) {
    const rows = readDemoStudents();
    const index = rows.findIndex(row => row.id === id);
    if (index < 0) throw new Error("Aluno não encontrado.");
    rows[index] = { ...rows[index], ...input, id, updated_at: new Date().toISOString() };
    writeDemoStudents(rows);
    return rows[index];
  },

  async remove(id) {
    const rows = readDemoStudents();
    const exists = rows.some(row => row.id === id);
    if (!exists) return false;
    writeDemoStudents(rows.filter(row => row.id !== id));
    return true;
  },

  async exportDemoJson() {
    return JSON.stringify(await this.list(), null, 2);
  }
};

export function assertDemoMode() {
  if (V8_DATA_MODE !== "demo-local") {
    throw new Error("Modo de dados não reconhecido. Confirma a configuração antes de continuar.");
  }
}
