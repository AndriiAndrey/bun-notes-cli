import { createNewNote, getAllNotes, deleteNote } from "./db";
import type { Note } from "./types";

export function createNoteHandler(note: Note["note"]) {
  try {
    createNewNote(note);
    console.log(`Note "${note}" created successfully!`);
  } catch (err) {
    console.error(`Failed to create note: ${err}`);
  }
}

export function getAllNotesHandler() {
  try {
    const notes = getAllNotes();
    console.log(notes);
  } catch (err) {
    console.error(`Failed to get all notes: ${err}`);
  }
}

export function deleteNoteHandler(id: Note["id"]) {
  try {
    deleteNote(id);
    console.log(`Note "${id}" deleted successfully!`);
  } catch (err) {
    console.error(`Failed to delete note: ${err}`);
  }
}
