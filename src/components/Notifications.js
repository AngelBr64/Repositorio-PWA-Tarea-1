import React from "react";

export default function Notifications() {
  const requestPermission = () => {
    if ("Notification" in window) {
      Notification.requestPermission().then((result) => {
        if (result === "granted") {
          new Notification("¡Bienvenido a Game Store!", {
            body: "Gracias por activar las notificaciones 🎮",
            icon: "/logo192.png",
          });
        }
      });
    }
  };

  return <button onClick={requestPermission}>🔔 Activar Notificaciones</button>;
}
