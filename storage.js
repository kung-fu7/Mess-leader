/* Shared IndexedDB storage layer for Mess Ledger.
   Used by index.html, share-target.html, and sw.js (via importScripts). */

const DB_NAME = 'mess-ledger-db';
const DB_VERSION = 1;

function openDB() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains('meta')) db.createObjectStore('meta');
      if (!db.objectStoreNames.contains('receipts')) db.createObjectStore('receipts');
      if (!db.objectStoreNames.contains('shared')) db.createObjectStore('shared');
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function idbGet(store, key) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(store, 'readonly');
    const r = tx.objectStore(store).get(key);
    r.onsuccess = () => resolve(r.result);
    r.onerror = () => reject(r.error);
  });
}

async function idbSet(store, key, value) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(store, 'readwrite');
    tx.objectStore(store).put(value, key);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

async function idbDelete(store, key) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(store, 'readwrite');
    tx.objectStore(store).delete(key);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

const Storage = {
  getRoommates: () => idbGet('meta', 'roommates').then(v => v || []),
  saveRoommates: (list) => idbSet('meta', 'roommates', list),
  getEntries: () => idbGet('meta', 'entries').then(v => v || []),
  saveEntries: (list) => idbSet('meta', 'entries', list),
  saveReceipt: (id, dataUrl) => idbSet('receipts', id, dataUrl),
  getReceipt: (id) => idbGet('receipts', id),
  deleteReceipt: (id) => idbDelete('receipts', id),
  getPendingShare: () => idbGet('shared', 'pending'),
  savePendingShare: (value) => idbSet('shared', 'pending', value),
  clearPendingShare: () => idbDelete('shared', 'pending')
};
