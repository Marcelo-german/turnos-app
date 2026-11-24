import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Servicios from "./pages/Servicios";

function App() {
  return (
    // 1. Cada Route dice: "si la URL es X, mostrá esta pantalla"
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/servicios" element={<Servicios />} />
      {/* 2. Cualquier otra URL redirige a /login */}
      <Route path="*" element={<Navigate to="/login" />} />
    </Routes>
  );
}

export default App;
