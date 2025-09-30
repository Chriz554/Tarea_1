import React, { useEffect, useState } from "react";
import Home from "./Home";

export default function Splash() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="splash-container">
      {loading ? (
        <div className="splash-card">
          <h1 className="splash-title">PWA</h1>
          <p className="splash-message">Cargando...</p>
        </div>
      ) : (
        <Home />
      )}
    </div>
  );
}
