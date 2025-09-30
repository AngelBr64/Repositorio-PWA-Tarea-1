export function register() {
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker
        .register(`${process.env.PUBLIC_URL}/service-worker.js`)
        .then((reg) => console.log("Service Worker registrado:", reg))
        .catch((err) => console.error("Error registrando SW:", err));
    });
  }
}
