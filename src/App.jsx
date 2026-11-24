import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";

function App() {
  return (
    // 1. Cada Route dice: "si la URL es X, mostrá esta pantalla"
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/servicios" element={<h1>Servicios (próximamente)</h1>} />
      {/* 2. Cualquier otra URL redirige a /login */}
      <Route path="*" element={<Navigate to="/login" />} />
    </Routes>
  );
}

export default App;
