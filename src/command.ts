import yargs from "yargs";

import { hideBin } from "yargs/helpers";

import {
  createNoteHandler,
  deleteNoteHandler,
  getAllNotesHandler,
} from "./handler";
import type { Note } from "./types";

export function initCommander(): void {
  yargs(hideBin(process.argv))
    .command<{ note: Note["note"] }>(
      "new <note>",
      "Create a new note",
      (yargs) => {
        yargs.positional("note", {
          description: "The content of the note",
          type: "string",
        });
      },
      (argv) => createNoteHandler(argv.note)
    )
    .command(
      "show all notes",
      "Show all notes",
      (yargs) => {},
      (argv) => getAllNotesHandler()
    )
    .command<{ id: Note["id"] }>(
      "delete <id>",
      "Delete a note",
      (yargs) => {
        yargs.positional("id", {
          description: "The id of the note",
          type: "number",
        });
      },
      (argv) => deleteNoteHandler(argv.id)
    )
    .parse();
}
