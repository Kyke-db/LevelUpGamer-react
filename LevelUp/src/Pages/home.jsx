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
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3344.865086985715!2d-71.53576438795994!3d-33.033684676181075!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9689de64d74fd4af%3A0x8004f381e9055a38!2sDuoc%20UC%20Vi%C3%B1a%20Del%20Mar!5e0!3m2!1ses-419!2scl!4v1764007832475!5m2!1ses-419!2scl"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </section>

      {/* ---------------------- CONTACTO + REDES SOCIALES ---------------------- */}
      <section className="contacto">
        <h2>Contacto</h2>
        <p><strong>📧 Email:</strong> contacto@levelupgamer.cl</p>
        <p><strong>📞 Teléfono:</strong> +56 9 1234 5678</p>

        <div className="redes">
          <h3>Síguenos en nuestras redes</h3>
          <div className="iconos-redes">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">Facebook</a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer">TikTok</a>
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
