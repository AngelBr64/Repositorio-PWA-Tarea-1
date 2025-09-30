import React, { useRef } from "react";

export default function Camera() {
  const videoRef = useRef(null);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) videoRef.current.srcObject = stream;
    } catch (err) {
      alert("No se pudo acceder a la cámara: " + err.message);
    }
  };

  return (
    <div style={{ marginTop: "1rem" }}>
      <button onClick={startCamera}>📷 Usar Cámara</button>
      <video ref={videoRef} autoPlay style={{ width: "100%", marginTop: "0.5rem" }} />
    </div>
  );
}
