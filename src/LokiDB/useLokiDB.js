// useLokiDB.js
import Loki from "lokijs";
import { writeFile, readTextFile, exists } from "@tauri-apps/api/fs";
import { appDataDir } from "@tauri-apps/api/path";

const DB_FILE_NAME = "my-loki-db.json";

export async function createLokiDB() {
  const appDir = await appDataDir();
  const dbPath = `${appDir}${DB_FILE_NAME}`;

  const db = new Loki(DB_FILE_NAME, {
    autoload: true,
    autoloadCallback: async () => {
      const fileExists = await exists(dbPath);
      if (fileExists) {
        const data = await readTextFile(dbPath);
        db.loadJSON(data);
      } else {
        db.addCollection("users");
      }
    },
    autosave: true,
    autosaveInterval: 5000, // save every 5s
    autosaveCallback: async () => {
      const serialized = db.serialize();
      await writeFile({ path: dbPath, contents: serialized });
      console.log("[LokiJS] Autosaved");
    },
  });

  return db;
}
