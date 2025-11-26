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

  // Descuento dinámico según usuario conectado
  const getDescuento = () => {
    if (!user) return 0;
    const userCorreo = user.correo || user.email || user.usuario || '';
    if (userCorreo.toLowerCase().endsWith("@duocuc.cl")) {
      return 0.15;
    }
    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
    const usuarioCompleto = usuarios.find(u => (u.correo === userCorreo) || (u.email === userCorreo));
    return usuarioCompleto?.descuento || 0;
  };

  // Cuando cambie el usuario (login/logout/cambio), recargar o limpiar el carrito
  useEffect(() => {
    if (user) {
      setUsuario(user);
      const userCorreo = user.correo || user.email || user.usuario || '';
      const claveCarrito = `carrito_${userCorreo}`;
      const carritoGuardado = JSON.parse(localStorage.getItem(claveCarrito)) || [];
      setCarrito(carritoGuardado);
    } else {
      // No hay usuario: limpiar estado local del carrito
      setUsuario(null);
      setCarrito([]);
    }
  }, [user]);


  // Guardar carrito solo si hay usuario (evitar sobrescribir el carrito de otro usuario)
  useEffect(() => {
    if (!usuario) return;
    const claveCarrito = `carrito_${usuario.correo || usuario.email || usuario.usuario}`;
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

  const descuento = getDescuento();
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
