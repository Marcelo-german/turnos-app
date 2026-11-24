import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../services/auth";

function Login() {
  // 1. ESTADOS: guardan lo que escribe el usuario y el error
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // 2. NAVEGACIÓN: nos permite cambiar de pantalla por código
  const navigate = useNavigate();

  // 3. ENVÍO DEL FORMULARIO
  const manejarEnvio = async (e) => {
    e.preventDefault(); // evita que la página se recargue
    setError("");
    try {
      await login(email, password); // llama al backend
      navigate("/servicios"); // si salió bien, vamos a servicios
    } catch (err) {
      setError(err.message); // si falló, mostramos el error
    }
  };

  // 4. LO QUE SE VE EN PANTALLA
  return (
    <div>
      <h1>Ingresar</h1>
      <form onSubmit={manejarEnvio}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit">Ingresar</button>
      </form>
      {error && <p>{error}</p>}
    </div>
  );
}

export default Login;