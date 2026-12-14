
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Inicio from "./pages/Inicio";
import Login from "./pages/Login";
import Servicios from "./pages/Servicios";

function App() {
  return (
    <>
      {/* 1. La barra va arriba y se ve en todas las pantallas */}
      <Navbar />

      {/* 2. Cada Route dice: "si la URL es X, mostrá esta pantalla" */}
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/login" element={<Login />} />
        <Route path="/servicios" element={<Servicios />} />
        {/* 3. Cualquier otra URL redirige al inicio */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </>
  );
}

export default App;