import { openDB } from "idb";

const dbPromise = openDB("mi-db", 1, {
  upgrade(db) {
    db.createObjectStore("notas", { keyPath: "id", autoIncrement: true });
  },
});

export async function addNota(texto) {
  const db = await dbPromise;
  await db.add("notas", { texto, fecha: new Date().toISOString() });
}

export async function getNotas() {
  const db = await dbPromise;
  return await db.getAll("notas");
}