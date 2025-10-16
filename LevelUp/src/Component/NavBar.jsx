import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./NavbarStyles.css";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [logueado, setLogueado] = useState(false); // 👈 estado para saber si hay sesión
  const navigate = useNavigate();

  useEffect(() => {
    // Verificar si hay un usuario logueado guardado
    const usuarioActivo = JSON.parse(localStorage.getItem("usuarioActivo"));
    setLogueado(!!usuarioActivo);
  }, []);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const cerrarSesion = () => {
    localStorage.removeItem("usuarioActivo"); // 👈 borra usuario activo
    setLogueado(false);
    navigate("/login"); // redirige al login
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo">LEVEL-UP GAMER</div>

        <div className={`navbar-links ${menuOpen ? "active" : ""}`}>
          <Link to="/" onClick={closeMenu}>HOME</Link>

          {!logueado ? (
            <Link to="/login" onClick={closeMenu}>LOGIN</Link>
          ) : (
            <button className="logout-btn" onClick={cerrarSesion}>
              CERRAR SESIÓN
            </button>
          )}
        </div>

        <div className="menu-toggle" onClick={toggleMenu}>
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
