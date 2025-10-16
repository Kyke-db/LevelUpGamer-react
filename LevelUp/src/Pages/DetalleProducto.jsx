import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./Productos.css";
import { useCarrito } from "../Context/CarritoContext"; 

function DetalleProducto() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [producto, setProducto] = useState(null);
  const { agregarAlCarrito } = useCarrito();

  useEffect(() => {
    
    const productosGuardados = JSON.parse(localStorage.getItem("productos")) || [];
    const prod = productosGuardados.find((p) => p.id === parseInt(id));
    setProducto(prod);
  }, [id]);

  const handleAgregar = () => {
    const usuarioActivo = JSON.parse(localStorage.getItem("usuarioActivo"));
    if (!usuarioActivo) {
      alert("Debes iniciar sesión para añadir productos al carrito.");
      navigate("/Login");
      return;
    }

    
    agregarAlCarrito({
      id: producto.id,
      nombre: producto.nombre,
      precio: producto.precio,
      imagen: producto.imagen,
    });

    alert("Producto añadido al carrito.");
  };

  if (!producto) {
    return (
      <p style={{ textAlign: "center", marginTop: "50px" }}>
        Producto no encontrado
      </p>
    );
  }

  return (
    <div className="detalle-container">
      <div className="detalle-card">
        <img
          src={producto.imagen}
          alt={producto.nombre}
          className="detalle-imagen"
        />
        <h2 className="detalle-nombre">{producto.nombre}</h2>
        <p className="detalle-precio">${producto.precio.toLocaleString()}</p>
        <p className="detalle-descripcion">
          {producto.descripcion ||
            "Este producto es de excelente calidad y potencia tu experiencia gamer."}
        </p>

        <div className="detalle-botones">
          <button className="detalle-boton" onClick={() => navigate(-1)}>
            Volver a productos
          </button>
          <button className="detalle-boton" onClick={handleAgregar}>
            Añadir al carrito
          </button>
        </div>
      </div>
    </div>
  );
}

export default DetalleProducto;
