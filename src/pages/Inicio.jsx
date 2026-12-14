import { Link } from "react-router-dom";
import { usuarioActual } from "../services/auth";

function Inicio() {
  // 1. Leemos si hay un usuario logueado
  const usuario = usuarioActual();

  return (
    <div className="relative flex min-h-[90vh] items-center justify-center overflow-hidden bg-gradient-to-br from-neutral-950 via-neutral-900 to-amber-950 px-6">
      {/* 2. Círculos dorados difuminados de decoración */}
      <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-amber-400/10 blur-3xl" />
      <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-amber-400/10 blur-3xl" />

      <div className="relative z-10 max-w-3xl text-center">
        <p className="text-sm tracking-[0.4em] text-amber-400">
          BELLEZA Y BIENESTAR
        </p>

        <h1 className="mt-6 text-5xl font-light leading-tight md:text-7xl">
          Reservá tu turno{" "}
          <span className="text-amber-400">en segundos</span>
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-lg text-neutral-400">
          Peluquería, uñas y masajes. Elegí tu servicio, mirá los horarios
          disponibles y confirmá desde donde estés.
        </p>

        {/* 3. Botones: "Ingresar" solo si no hay sesión */}
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link
            to="/servicios"
            className="rounded-full bg-amber-400 px-8 py-3 font-medium text-black transition hover:bg-amber-300"
          >
            Ver servicios
          </Link>
          {!usuario && (
            <Link
              to="/login"
              className="rounded-full border border-neutral-600 px-8 py-3 text-neutral-200 transition hover:border-amber-400"
            >
              Ingresar
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

export default Inicio;