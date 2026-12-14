import { useState } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import { login, usuarioActual } from "../services/auth";

function Login() {
  // 1. ESTADOS: lo que escribe el usuario, el error y si está cargando
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);

  // 2. NAVEGACIÓN
  const navigate = useNavigate();

  // 3. ENVÍO DEL FORMULARIO
  const manejarEnvio = async (e) => {
    e.preventDefault();
    setError("");
    setCargando(true);
    try {
      await login(email, password);
      navigate("/servicios");
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  };

  // 4. Si ya hay sesión, no mostramos el formulario: vamos a servicios
  if (usuarioActual()) {
    return <Navigate to="/servicios" />;
  }

  // 5. LO QUE SE VE EN PANTALLA
  return (
    <div className="flex min-h-[80vh] items-center justify-center px-6">
      <div className="w-full max-w-md rounded-2xl border border-neutral-800 bg-neutral-900 p-8 shadow-2xl">
        <h1 className="text-center text-3xl font-light tracking-widest text-amber-400">
          INGRESAR
        </h1>
        <p className="mt-2 text-center text-sm text-neutral-400">
          Entrá para reservar tu turno
        </p>

        <form onSubmit={manejarEnvio} className="mt-8 space-y-4">
          <div>
            <label className="mb-1 block text-sm text-neutral-300">
              Correo electrónico
            </label>
            <input
              type="email"
              placeholder="tu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-neutral-700 bg-neutral-950 px-4 py-3 text-white outline-none transition focus:border-amber-400"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm text-neutral-300">
              Contraseña
            </label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-neutral-700 bg-neutral-950 px-4 py-3 text-white outline-none transition focus:border-amber-400"
            />
          </div>

          {error && (
            <p className="rounded-lg bg-red-950 px-4 py-2 text-sm text-red-400">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={cargando}
            className="w-full rounded-lg bg-amber-400 py-3 font-medium text-black transition hover:bg-amber-300 disabled:opacity-50"
          >
            {cargando ? "Ingresando..." : "Ingresar"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;