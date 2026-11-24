import { Link, useNavigate } from "react-router-dom";
import { usuarioActual, logout } from "../services/auth";

function Navbar() {
  // 1. navigate nos permite cambiar de pantalla por código
  const navigate = useNavigate();

  // 2. Leemos si hay un usuario logueado (guardado en localStorage)
  const usuario = usuarioActual();

  // 3. Al salir: borramos token y usuario, y volvemos al login
  const salir = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="sticky top-0 z-10 border-b border-neutral-800 bg-neutral-950/90 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        {/* 4. Logo */}
        <Link
          to="/servicios"
          className="text-xl font-light tracking-widest text-amber-400"
        >
          TURNOS
        </Link>

        {/* 5. Links y botón según si hay sesión o no */}
        <div className="flex items-center gap-6 text-sm">
          <Link to="/servicios" className="text-neutral-300 hover:text-amber-400">
            Servicios
          </Link>

          {usuario ? (
            <>
              <span className="text-neutral-500">Hola, {usuario.nombre}</span>
              <button
                onClick={salir}
                className="rounded-full border border-neutral-700 px-4 py-1 text-neutral-300 transition hover:border-amber-400"
              >
                Salir
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="rounded-full bg-amber-400 px-4 py-1 font-medium text-black"
            >
              Ingresar
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;