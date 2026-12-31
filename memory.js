const OverMemory = {
  database: null,

  async iniciar() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open("OverchatMemory", 1);

      request.onupgradeneeded = event => {
        const db = event.target.result;

        if (!db.objectStoreNames.contains("messages")) {
          db.createObjectStore("messages", {
            keyPath: "id",
            autoIncrement: true
          });
        }

        if (!db.objectStoreNames.contains("memories")) {
          db.createObjectStore("memories", {
            keyPath: "id"
          });
        }
      };

      request.onsuccess = event => {
        this.database = event.target.result;
        resolve();
      };

      request.onerror = () => reject(request.error);
    });
  },

  async salvarMensagem(role, content) {
    const transaction = this.database.transaction(
      "messages", "readwrite"
    );

    transaction.objectStore("messages").add({
      role,
      content,
      date: new Date().toISOString()
    });
  },

  async buscarHistorico() {
    return new Promise((resolve, reject) => {
      const request = this.database
        .transaction("messages", "readonly")
        .objectStore("messages")
        .getAll();

      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  },

  async salvarMemoria(id, content) {
    const transaction = this.database.transaction(
      "memories", "readwrite"
    );

    transaction.objectStore("memories").put({
      id,
      content
    });
  },

  async buscarMemorias() {
    return new Promise((resolve, reject) => {
      const request = this.database
        .transaction("memories", "readonly")
        .objectStore("memories")
        .getAll();

      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }
};