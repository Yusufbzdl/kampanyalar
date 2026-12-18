import fs from "node:fs";
import path from "node:path";
import { INITIAL_DB } from "./seed";
import type { DatabaseState } from "./types";

const DATA_DIR = path.join(process.cwd(), ".data");
const DB_PATH = path.join(DATA_DIR, "db.json");

export function readDb(): DatabaseState {
  try {
    if (!fs.existsSync(DB_PATH)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
      fs.writeFileSync(DB_PATH, JSON.stringify(INITIAL_DB, null, 2), "utf-8");
      return structuredClone(INITIAL_DB);
    }
    const raw = fs.readFileSync(DB_PATH, "utf-8");
    return JSON.parse(raw) as DatabaseState;
  } catch {
    return structuredClone(INITIAL_DB);
  }
}

export function writeDb(state: DatabaseState): void {
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    fs.writeFileSync(DB_PATH, JSON.stringify(state, null, 2), "utf-8");
  } catch {
    // Serverless/read-only ortamlarda sessizce devam et
  }
}
