import { useState, useEffect } from "react";
import { apiFetch } from "../services/api";

function Servicios() {
  // 1. ESTADOS: lista de servicios, categoría elegida y error
  const [servicios, setServicios] = useState([]);
  const [categoria, setCategoria] = useState("");
  const [error, setError] = useState("");

  // 2. useEffect: se ejecuta al abrir la pantalla y cada vez que cambia la categoría
  useEffect(() => {
    const cargar = async () => {
      try {
        const ruta = categoria
          ? `/api/servicios?categoria=${categoria}`
          : "/api/servicios";
        const datos = await apiFetch(ruta);
        setServicios(datos);
        setError("");
      } catch (err) {
        setError(err.message);
      }
    };
    cargar();
  }, [categoria]);

  // 3. LO QUE SE VE EN PANTALLA
  return (
    <div>
      <h1>Servicios</h1>

      {/* 4. Botones de filtro por categoría */}
      <button onClick={() => setCategoria("")}>Todos</button>
      <button onClick={() => setCategoria("peluqueria")}>Peluquería</button>
      <button onClick={() => setCategoria("unas")}>Uñas</button>
      <button onClick={() => setCategoria("masajes")}>Masajes</button>

      {error && <p>{error}</p>}

      {/* 5. Una tarjeta por cada servicio */}
      {servicios.map((s) => (
        <div key={s._id}>
          <h3>{s.nombre}</h3>
          <p>Precio: ${s.precio}</p>
          <p>Duración: {s.duracion} min</p>
        </div>
      ))}
    </div>
  );
}

export default Servicios;