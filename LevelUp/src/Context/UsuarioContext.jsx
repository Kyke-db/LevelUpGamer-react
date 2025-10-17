import React, { createContext, useState, useEffect } from "react";

export const UsuarioContext = createContext();

export const UsuarioProvider = ({ children }) => {
  const [usuario, setUsuario] = useState(null);

  // 🔹 Al montar, intenta recuperar el usuario guardado
  useEffect(() => {
    const usuarioGuardado = JSON.parse(localStorage.getItem("usuarioActivo"));
    if (usuarioGuardado) setUsuario(usuarioGuardado);
  }, []);

  // ✅ Función para iniciar sesión
  const iniciarSesion = (usuarioDatos) => {
    setUsuario(usuarioDatos);
    localStorage.setItem("usuarioActivo", JSON.stringify(usuarioDatos));
  };

  // 🚪 Función para cerrar sesión
  const cerrarSesion = () => {
    setUsuario(null);
    localStorage.removeItem("usuarioActivo");
  };

  return (
    <UsuarioContext.Provider value={{ usuario, iniciarSesion, cerrarSesion }}>
      {children}
    </UsuarioContext.Provider>
  );
};
