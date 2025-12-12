import { Database } from "bun:sqlite";

import type { Note } from "./types";

const db = new Database("mydb.sqlite", { create: true });
db.run("PRAGMA journal_mode = WAL;");

export const noteTableQuery = db.prepare(`CREATE TABLE IF NOT EXISTS note (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  note TEXT NOT NULL
)`);

export function createNewNote(note: string): void {
  const query = db.query(`INSERT INTO note (note) VALUES (?)`);
  query.run(note);
}

export function getAllNotes(): Note[] {
  const query = db.query(`SELECT * FROM note`);
  const notes = query.all();
  return notes as Note[];
}

export function deleteNote(id: Note["id"]): void {
  const query = db.query(`DELETE FROM note WHERE id = ?`);
  query.run(id);
}
