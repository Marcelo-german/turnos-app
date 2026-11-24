import { useState, useEffect } from "react";
import { apiFetch } from "../services/api";

function Servicios() {
  // 1. ESTADOS: lista de servicios, categoría elegida y error
  const [servicios, setServicios] = useState([]);
  const [categoria, setCategoria] = useState("");
  const [error, setError] = useState("");

  // 2. CATEGORÍAS para los botones de filtro
  const categorias = [
    { valor: "", nombre: "Todos" },
    { valor: "peluqueria", nombre: "Peluquería" },
    { valor: "unas", nombre: "Uñas" },
    { valor: "masajes", nombre: "Masajes" },
  ];

  // 3. useEffect: pide los servicios al abrir y cada vez que cambia la categoría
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

  // 4. LO QUE SE VE EN PANTALLA
  return (
    <div className="min-h-screen px-6 py-12">
      <div className="mx-auto max-w-5xl">
        {/* 5. Título */}
        <h1 className="text-center text-4xl font-light tracking-widest text-amber-400">
          NUESTROS SERVICIOS
        </h1>
        <p className="mt-2 text-center text-neutral-400">
          Elegí el servicio y reservá tu turno
        </p>

        {/* 6. Botones de filtro */}
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {categorias.map((c) => (
            <button
              key={c.valor}
              onClick={() => setCategoria(c.valor)}
              className={`rounded-full border px-5 py-2 text-sm transition ${
                categoria === c.valor
                  ? "border-amber-400 bg-amber-400 text-black"
                  : "border-neutral-700 text-neutral-300 hover:border-amber-400"
              }`}
            >
              {c.nombre}
            </button>
          ))}
        </div>

        {error && <p className="mt-6 text-center text-red-400">{error}</p>}

        {/* 7. Grilla de tarjetas */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {servicios.map((s) => (
            <div
              key={s._id}
              className="rounded-2xl border border-neutral-800 bg-neutral-900 p-6 transition hover:-translate-y-1 hover:border-amber-400"
            >
              <h3 className="text-xl font-medium">{s.nombre}</h3>
              <p className="mt-1 text-sm text-neutral-400">
                {s.duracion} minutos
              </p>
              <p className="mt-4 text-2xl font-light text-amber-400">
                ${s.precio}
              </p>
              <button className="mt-6 w-full rounded-lg bg-amber-400 py-2 font-medium text-black transition hover:bg-amber-300">
                Reservar
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Servicios;