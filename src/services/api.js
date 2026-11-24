// 1. URL BASE DEL BACKEND (viene del .env)
const API_URL = import.meta.env.VITE_API_URL;

// 2. FUNCIÓN GENERAL PARA HACER REQUESTS
export const apiFetch = async (ruta, opciones = {}) => {
  const token = localStorage.getItem("token");

  const headers = {
    "Content-Type": "application/json",
    ...(token && { Authorization: `Bearer ${token}` }),
    ...opciones.headers,
  };

  const respuesta = await fetch(`${API_URL}${ruta}`, {
    ...opciones,
    headers,
  });

  const datos = await respuesta.json();

  if (!respuesta.ok) {
    throw new Error(datos.mensaje || "Error en la request");
  }

  return datos;
};
