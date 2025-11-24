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

      <section className="location">
        <h2>Encuéntranos</h2>
        <p>Álvarez 2300-2354, Viña del Mar, Valparaíso — Ven a visitarnos</p>
        <div className="map-container">
          <iframe
            title="Ubicación Level-Up Gamer"
            src="https://maps.google.com/maps?q=-33.033446,-71.533109&z=17&output=embed"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </section>


      <footer className="footer">
        <p>© 2025 LEVEL-UP GAMER - Todos los derechos reservados</p>
      </footer>
    </main>
  );
}

export default Home;
