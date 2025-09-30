import React, { useState, useEffect } from "react";
import { addNota, getNotas } from "../utils/db";

export default function OfflineData() {
  const [notas, setNotas] = useState([]);
  const [texto, setTexto] = useState("");

  useEffect(() => {
    getNotas().then(setNotas);
  }, []);

  const guardarNota = async () => {
    await addNota(texto);
    setTexto("");
    setNotas(await getNotas());
  };

  return (
    <div>
      <input
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        placeholder="Escribe una nota"
      />
      <button onClick={guardarNota}>Guardar</button>

      <ul>
        {notas.map((n) => (
          <li key={n.id}>{n.texto} - {new Date(n.fecha).toLocaleString()}</li>
        ))}
      </ul>
    </div>
  );
}