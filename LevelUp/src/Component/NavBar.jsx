import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCarrito } from "../Context/CarritoContext"; 
import { useAuth } from "../Context/AuthContext";
import "./NavbarStyles.css";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const { carrito } = useCarrito(); 
  const navigate = useNavigate();

  const cerrarSesion = () => {
    logout();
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

          {user && (
            <>
              <Link to="/Perfil" onClick={closeMenu}>PERFIL</Link>
              <button
                className="carrito-btn"
                onClick={() => navigate("/Carrito")}
              >
                🛒
                {cantidadCarrito > 0 && (
                  <span className="carrito-count">{cantidadCarrito}</span>
                )}
              </button>
            </>  
          )}

          {!user ? (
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
