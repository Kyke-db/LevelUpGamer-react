import React, { useEffect, useState } from "react";
import "./Carrito.css";
import { useCarrito } from "../Context/CarritoContext"; 

function Carrito() {
  const {
    carrito,
    usuario,
    eliminarDelCarrito,
    vaciarCarrito,
    totalSinDescuento,
    descuentoAplicado,
    totalConDescuento
  } = useCarrito();

  const [nombreUsuario, setNombreUsuario] = useState("");

  useEffect(() => {
    if (usuario) {
      setNombreUsuario(usuario.nombre || usuario.email);
    }
  }, [usuario]);

  if (!usuario) {
    return (
      <p style={{ textAlign: "center", marginTop: "50px" }}>
        Debes iniciar sesión para ver tu carrito.
      </p>
    );
  }

  return (
    <div className="carrito-container">
      <h2>🛒 Carrito de {nombreUsuario}</h2>

      {carrito.length === 0 ? (
        <p>Tu carrito está vacío.</p>
      ) : (
        <>
          <table className="carrito-tabla">
            <thead>
              <tr>
                <th>Producto</th>
                <th>Precio</th>
                <th>Cantidad</th>
                <th>Subtotal</th>
                <th>Acción</th>
              </tr>
            </thead>
            <tbody>
              {carrito.map((item) => (
                <tr key={item.id}>
                  <td>{item.nombre}</td>
                  <td>${item.precio.toLocaleString()}</td>
                  <td>{item.cantidad}</td>
                  <td>${(item.precio * item.cantidad).toLocaleString()}</td>
                  <td>
                    <button
                      className="eliminar-boton"
                      onClick={() => eliminarDelCarrito(item.id)}
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="carrito-totales">
            <p><b>Total sin descuento:</b> ${totalSinDescuento.toLocaleString()}</p>
            <p><b>Descuento aplicado:</b> ${descuentoAplicado.toLocaleString()}</p>
            <p><b>Total con descuento:</b> ${totalConDescuento.toLocaleString()}</p>
          </div>

          <button className="vaciar-boton" onClick={vaciarCarrito}>
            Vaciar carrito
          </button>
        </>
      )}
    </div>
  );
}

export default Carrito;
