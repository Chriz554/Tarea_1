import React, { useRef, useState } from "react";
import OfflineData from "./OfflineData";
import RemoteData from "./RemoteData";

export default function Home() {
  const videoRef = useRef(null);
  const [streamActivo, setStreamActivo] = useState(null);

  const pedirNotificacion = () => {
    Notification.requestPermission().then((perm) => {
      if (perm === "granted") {
        new Notification("Hola, esto es una pruebaaa!");
      }
    });
  };

  const toggleCamara = async () => {
    if (streamActivo) {
      // 🔹 Detener cámara
      streamActivo.getTracks().forEach((track) => track.stop());
      if (videoRef.current) videoRef.current.srcObject = null;
      setStreamActivo(null);
    } else {
      try {
        // 🔹 Iniciar cámara
        const stream = await navigator.mediaDevices.getUserMedia({
          video: true,
        });
        if (videoRef.current) videoRef.current.srcObject = stream;
        setStreamActivo(stream);
      } catch (err) {
        console.error("Error cámara:", err);
      }
    }
  };

  const obtenerUbicacion = () => {
    navigator.geolocation.getCurrentPosition(
      (pos) =>
        alert(`Lat: ${pos.coords.latitude}, Lng: ${pos.coords.longitude}`),
      (err) => console.error("Error GPS:", err)
    );
  };

  return (
    <div>
      <h2>Home</h2>
      <button onClick={pedirNotificacion}>Enviar Notificación</button>
      <button onClick={toggleCamara}>
        {streamActivo ? "Cerrar Cámara" : "Abrir Cámara"}
      </button>
      <button onClick={obtenerUbicacion}>Obtener Ubicación</button>

      <h3>Datos Offline</h3>
      <OfflineData />

      <h3>Datos Remotos</h3>
      <RemoteData />

      <video
        ref={videoRef}
        autoPlay
        playsInline
        style={{ width: "200px", marginTop: "10px" }}
      ></video>
    </div>
  );
}
