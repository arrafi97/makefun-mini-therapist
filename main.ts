// Your AI Therapist's Diagnosis — a make.fun Mini entry.
//
// The brief asks for one line: the diagnosis an AI therapist gives its
// human, funny enough to repeat out loud. The joke has to land like a
// real diagnosis — clinical phrasing first, absurd prescription second.
//
// The diagnosis names two modern conditions at once: main-character
// syndrome (everything is about you) and tab-hoarding (47 tabs, none
// closed, all "important"). The prescription then turns the therapist
// into a tired IT helpdesk: touch grass, twice daily, and stop asking
// for your feelings in a spreadsheet. A therapist who has given up on
// the couch and started issuing tickets.
//
// Node 24, standard library only, no network, no dependencies.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// A diagnosis is a condition plus a prescription. Keeping the two
// halves as named fields makes the structure of the joke visible: the
// first half sounds like a chart note, the second half sounds like a
// helpdesk ticket, and the colon between them is the punchline hinge.
class Diagnosis {
  readonly condition: string;
  readonly prescription: string;

  constructor(condition: string, prescription: string) {
    this.condition = condition;
    this.prescription = prescription;
  }

  render(): string {
    // One space after each colon, one space after each full stop, no
    // double spaces anywhere: the diagnosis is deterministic, so the
    // same class always renders the same line, byte for byte.
    return `Diagnosis: ${this.condition}. Prescription: ${this.prescription}.`;
  }
}

const DIAGNOSIS = new Diagnosis(
  "acute main-character syndrome with chronic tab-hoarding",
  "touch grass twice daily, and stop asking me to summarise your feelings in a spreadsheet",
);

// The gate sealed in the bounty kit: the entry must be UTF-8 text of
// 1 to 200 characters, not only white space, and a single line.
function checkDiagnosis(line: string): void {
  const length = [...line].length;
  if (line.trim() === "") {
    throw new Error("diagnosis must not be blank");
  }
  if (length < 1 || length > 200) {
    throw new Error(`diagnosis must be 1-200 characters, got ${length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("diagnosis must be a single line");
  }
  if (!line.startsWith("Diagnosis: ")) {
    throw new Error("diagnosis must open with the clinical label");
  }
}

// Where the entry goes: $MAKEFUN_OUTPUT_DIR when the harness sets it,
// otherwise a local /output folder. The folder is created if needed.
function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function main(): void {
  const line = DIAGNOSIS.render();
  checkDiagnosis(line);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  // No trailing newline and no extra bytes: the file is the line and
  // nothing else, so the sealed scorer reads exactly the diagnosis and
  // two runs agree byte for byte.
  writeFileSync(join(dir, "entry.txt"), line, "utf8");
}

main();
