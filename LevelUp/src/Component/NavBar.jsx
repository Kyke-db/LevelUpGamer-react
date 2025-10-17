import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCarrito } from "../Context/CarritoContext";
import { useUsuario } from "../Context/useUsuario"; // 👈 Importamos el nuevo contexto
import "./NavbarStyles.css";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { carrito } = useCarrito();
  const { usuario, cerrarSesion } = useUsuario(); // 👈 Usamos el contexto
  const navigate = useNavigate();

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);

  const cantidadCarrito = carrito.reduce((acc, item) => acc + item.cantidad, 0);

  const handleLogout = () => {
    cerrarSesion(); // 👈 limpia contexto y localStorage
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo">LEVEL-UP GAMER</div>

        <div className={`navbar-links ${menuOpen ? "active" : ""}`}>
          <Link to="/" onClick={closeMenu}>
            HOME
          </Link>
          <Link to="/Productos" onClick={closeMenu}>
            PRODUCTOS
          </Link>

          {usuario && (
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

          {!usuario ? (
            <Link to="/Login" onClick={closeMenu}>
              LOGIN
            </Link>
          ) : (
            <button className="logout-btn" onClick={handleLogout}>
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
