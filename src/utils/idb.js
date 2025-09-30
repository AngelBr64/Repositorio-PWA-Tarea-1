export function saveGame(game) {
  const request = indexedDB.open("GameStoreDB", 1);

  request.onupgradeneeded = function (e) {
    const db = e.target.result;
    if (!db.objectStoreNames.contains("games")) {
      db.createObjectStore("games", { keyPath: "id" });
    }
  };

  request.onsuccess = function (e) {
    const db = e.target.result;
    const tx = db.transaction("games", "readwrite");
    const store = tx.objectStore("games");
    store.put(game);
    tx.oncomplete = () => console.log("Juego guardado offline:", game);
  };
}
