import React, { createContext, useContext, useState, useEffect } from "react";


const CarritoContext = createContext();


export const useCarrito = () => {
  const context = useContext(CarritoContext);
  if (!context) {
    throw new Error("useCarrito debe usarse dentro de un CarritoProvider");
  }
  return context;
};

function CarritoProvider({ children }) {
  const [carrito, setCarrito] = useState([]);
  const [usuario, setUsuario] = useState(null);
  const [descuento, setDescuento] = useState(0);


  useEffect(() => {
    const usuarioActivo = JSON.parse(localStorage.getItem("usuarioActivo"));
    if (usuarioActivo) {
      setUsuario(usuarioActivo);


      const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
      const usuarioCompleto = usuarios.find(u => u.email === usuarioActivo.email);
      setDescuento(usuarioCompleto?.descuento || 0);


      const claveCarrito = `carrito_${usuarioActivo.email}`;
      const carritoGuardado = JSON.parse(localStorage.getItem(claveCarrito)) || [];
      setCarrito(carritoGuardado);
    }
  }, []);


  useEffect(() => {
    if (usuario) {
      const claveCarrito = `carrito_${usuario.email}`;
      localStorage.setItem(claveCarrito, JSON.stringify(carrito));
    }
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
