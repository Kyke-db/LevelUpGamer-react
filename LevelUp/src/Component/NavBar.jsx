import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCarrito } from "../Context/CarritoContext"; 
import "./NavbarStyles.css";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [logueado, setLogueado] = useState(false);
  const { carrito } = useCarrito(); 
  const navigate = useNavigate();

  useEffect(() => {
    const usuarioActivo = JSON.parse(localStorage.getItem("usuarioActivo"));
    setLogueado(!!usuarioActivo);
  }, []);

  const cerrarSesion = () => {
    localStorage.removeItem("usuarioActivo");
    setLogueado(false);
    navigate("/login");
  };

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);

  
  const cantidadCarrito = carrito.reduce((acc, item) => acc + item.cantidad, 0);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo">LEVEL-UP GAMER</div>

        <div className={`navbar-links ${menuOpen ? "active" : ""}`}>
          <Link to="/" onClick={closeMenu}>HOME</Link>
          <Link to="/Productos" onClick={closeMenu}>PRODUCTOS</Link>

          {logueado && (
            <button
              className="carrito-btn"
              onClick={() => navigate("/Carrito")}
            >
              🛒
              {cantidadCarrito > 0 && (
                <span className="carrito-count">{cantidadCarrito}</span>
              )}
            </button>
          )}

          {!logueado ? (
            <Link to="/Login" onClick={closeMenu}>LOGIN</Link>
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
