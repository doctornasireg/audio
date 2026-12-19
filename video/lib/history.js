// Every film he makes, kept in the browser with the script and the settings that made it.
const DB_NAME = 'studio-films';
const STORE = 'films';
const MAX_ENTRIES = 8;

function open() {
  return new Promise((res, rej) => {
    const r = indexedDB.open(DB_NAME, 1);
    r.onupgradeneeded = () => {
      const db = r.result;
      if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE, { keyPath: 'id' });
    };
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  });
}

export async function saveFilm(entry) {
  const db = await open();
  const all = await listFilms(db);
  const id = String(Date.now());
  const rec = { ...entry, id, at: Date.now() };
  await new Promise((res, rej) => {
    const tx = db.transaction(STORE, 'readwrite');
    tx.objectStore(STORE).put(rec);
    tx.oncomplete = res;
    tx.onerror = () => rej(tx.error);
  });
  // keep the newest MAX_ENTRIES
  const sorted = (await listFilms(db)).sort((a, b) => b.at - a.at);
  for (const old of sorted.slice(MAX_ENTRIES)) await deleteFilm(old.id, db);
  db.close();
  return id;
}

export async function listFilms(dbArg) {
  const db = dbArg || (await open());
  const out = await new Promise((res, rej) => {
    const tx = db.transaction(STORE, 'readonly');
    const req = tx.objectStore(STORE).getAll();
    req.onsuccess = () => res(req.result || []);
    req.onerror = () => rej(req.error);
  });
  if (!dbArg) db.close();
  return out.sort((a, b) => b.at - a.at);
}

export async function getFilm(id) {
  const db = await open();
  const rec = await new Promise((res, rej) => {
    const tx = db.transaction(STORE, 'readonly');
    const req = tx.objectStore(STORE).get(String(id));
    req.onsuccess = () => res(req.result || null);
    req.onerror = () => rej(req.error);
  });
  db.close();
  return rec;
}

export async function deleteFilm(id, dbArg) {
  const db = dbArg || (await open());
  await new Promise((res, rej) => {
    const tx = db.transaction(STORE, 'readwrite');
    tx.objectStore(STORE).delete(String(id));
    tx.oncomplete = res;
    tx.onerror = () => rej(tx.error);
  });
  if (!dbArg) db.close();
}
