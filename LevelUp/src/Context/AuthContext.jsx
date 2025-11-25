import React, { createContext, useContext, useState, useEffect } from 'react'

export const AuthContext = createContext(null);

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth debe usarse dentro de un AuthProvider");
    }
    return context;
}

const genCodReferido = (nombre) => {
  const base = (nombre && nombre.length >= 3) ? nombre.substring(0,3).toUpperCase():'USR';
  const numero = Math.floor(100+Math.random()*900);
  return `${base}${numero}`;
};

export function AuthProvider({ children }) {
  const normalize = (u) => {
    if (!u) return null;
    // Normalizar distintos esquemas: email/password -> correo/contrasenia
    const nombre = u.nombre || u.name || u.firstName || '';
    const correo = u.correo || u.email || u.usuario || '';
    const contrasenia = u.contrasenia || u.password || u.pass || '';
    const descuento = Number(u.descuento) || 0;

    //Para cuando iniciemos partamos con 0 puntos
    const levelPoints = u.levelPoints !== undefined ? Number(u.levelPoints):0;

    //si no tenemos un codigo de referido, creamos uno
    const micoderefencial = u.micoderefencial || genCodReferido(nombre);

    return{
      ...u,
      nombre,
      correo,
      contrasenia,
      descuento,
      levelPoints,
      micoderefencial
    };
  };

  const [user, setUser] = useState(() => {
    try {
      const raw = localStorage.getItem('usuarioActivo');
      return raw ? normalize(JSON.parse(raw)) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (user) localStorage.setItem('usuarioActivo', JSON.stringify(user));
    else localStorage.removeItem('usuarioActivo');
  }, [user]);

  const login = (userData) => setUser((prev) => {
    const normalized = normalize(userData);
    return normalized;
  });
  const logout = () => setUser(null);
  const updateProfile = (updates) => setUser(prev => (prev ? { ...prev, ...updates } : prev));

  return (
    <AuthContext.Provider value={{ user, login, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}