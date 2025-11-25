import React, { createContext, useContext, useState, useEffect } from "react";
import { useAuth } from "./AuthContext.jsx";


const CarritoContext = createContext();


export const useCarrito = () => {
  const context = useContext(CarritoContext);
  if (!context) {
    throw new Error("useCarrito debe usarse dentro de un CarritoProvider");
  }
  return context;
};

function CarritoProvider({ children }) {
  const { user } = useAuth();
  const [carrito, setCarrito] = useState([]);
  const [usuario, setUsuario] = useState(null);
  const [descuento, setDescuento] = useState(0);

  // Cuando cambie el usuario (login/logout/cambio), recargar o limpiar el carrito
  useEffect(() => {
    if (user) {
      setUsuario(user);

      const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
      // Intentar comparar por email o correo (normalizamos en AuthContext)
      const userEmail = user.email || user.correo || user.usuario || '';
      const usuarioCompleto = usuarios.find(u => (u.email === userEmail) || (u.correo === userEmail));
      setDescuento(usuarioCompleto?.descuento || 0);

      const claveCarrito = `carrito_${userEmail}`;
      const carritoGuardado = JSON.parse(localStorage.getItem(claveCarrito)) || [];
      setCarrito(carritoGuardado);
    } else {
      // No hay usuario: limpiar estado local del carrito
      setUsuario(null);
      setDescuento(0);
      setCarrito([]);
    }
  }, [user]);


  // Guardar carrito solo si hay usuario (evitar sobrescribir el carrito de otro usuario)
  useEffect(() => {
    if (!usuario) return;
    const claveCarrito = `carrito_${usuario.email || usuario.correo || usuario.usuario}`;
    localStorage.setItem(claveCarrito, JSON.stringify(carrito));
  }, [carrito, usuario]);


  const agregarAlCarrito = (producto) => {
    if (!usuario) return;

    setCarrito(prev => {
      const existe = prev.find(p => p.id === producto.id);
      if (existe) {
        return prev.map(p =>
          p.id === producto.id ? { ...p, cantidad: p.cantidad + 1 } : p
        );
      } else {
        return [...prev, { ...producto, cantidad: 1 }];
      }
    });
  };


  const eliminarDelCarrito = (id) => {
    setCarrito(prev => prev.filter(p => p.id !== id));
  };


  const vaciarCarrito = () => setCarrito([]);

  const totalSinDescuento = carrito.reduce(
    (acc, item) => acc + item.precio * item.cantidad,
    0
  );


  const descuentoAplicado = totalSinDescuento * descuento;

 
  const totalConDescuento = totalSinDescuento - descuentoAplicado;

  return (
    <CarritoContext.Provider
      value={{
        carrito,
        usuario,
        descuento,
        agregarAlCarrito,
        eliminarDelCarrito,
        vaciarCarrito,
        totalSinDescuento,
        descuentoAplicado,
        totalConDescuento,
      }}
    >
      {children}
    </CarritoContext.Provider>
  );
}


export default CarritoProvider;
