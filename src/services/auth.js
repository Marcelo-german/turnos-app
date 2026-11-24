import { apiFetch } from "./api";

// 1. REGISTRO
export const registrar = (nombre, email, password) =>
  apiFetch("/api/auth/registro", {
    method: "POST",
    body: JSON.stringify({ nombre, email, password }),
  });

// 2. LOGIN (guarda token y usuario en el navegador)
export const login = async (email, password) => {
  const datos = await apiFetch("/api/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
  localStorage.setItem("token", datos.token);
  localStorage.setItem("usuario", JSON.stringify(datos.usuario));
  return datos;
};

// 3. LOGOUT
export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("usuario");
};

// 4. USUARIO ACTUAL
export const usuarioActual = () => {
  const guardado = localStorage.getItem("usuario");
  return guardado ? JSON.parse(guardado) : null;
};
