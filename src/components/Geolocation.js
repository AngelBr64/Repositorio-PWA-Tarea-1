import React, { useState } from "react";

export default function Geolocation() {
  const [location, setLocation] = useState(null);

  const getLocation = () => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => setLocation({ lat: pos.coords.latitude, lon: pos.coords.longitude }),
        (err) => alert("Error obteniendo ubicación: " + err.message)
      );
    } else {
      alert("Geolocalización no soportada.");
    }
  };

  return (
    <div style={{ marginTop: "1rem" }}>
      <button onClick={getLocation}>📍 Obtener Ubicación</button>
      {location && <p>Lat: {location.lat}, Lon: {location.lon}</p>}
    </div>
  );
}
