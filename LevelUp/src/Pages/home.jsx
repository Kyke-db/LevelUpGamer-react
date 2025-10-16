import React from "react";
import "./Home.css";
import { useNavigate } from "react-router-dom"; 

function Home() {
  const navigate = useNavigate(); 

  const irAProductos = () => {
    navigate("/productos");
  };

  return (
    <main className="home">
      <header className="hero">
        <div className="overlay">
          <h1>TU TIENDA DE CONFIANZA</h1>
          <p>Los mejores periféricos para potenciar tu experiencia gamer.</p>
          <button onClick={irAProductos} className="cta">
            Explorar Productos
          </button>
        </div>
      </header>

      <section className="features">
        <h2>Nuestros Destacados</h2>
        <div className="product-grid">
          <div className="product-card">
            <img src="https://via.placeholder.com/200" alt="Teclado" />
            <h3>Teclado RGB</h3>
            <p>Precisión y estilo en cada pulsación.</p>
          </div>
          <div className="product-card">
            <img src="https://via.placeholder.com/200" alt="Mouse" />
            <h3>Mouse Gamer</h3>
            <p>Velocidad, control y diseño ergonómico.</p>
          </div>
          <div className="product-card">
            <img src="https://via.placeholder.com/200" alt="Audífonos" />
            <h3>Audífonos Pro</h3>
            <p>Sonido envolvente para tus partidas.</p>
          </div>
        </div>
      </section>

      <footer className="footer">
        <p>© 2025 LEVEL-UP GAMER - Todos los derechos reservados</p>
      </footer>
    </main>
  );
}

export default Home;
