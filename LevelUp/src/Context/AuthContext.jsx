import React, { createContext, useContext, useState, useEffect } from 'react'

export const AuthContext = createContext(null);

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth debe usarse dentro de un AuthProvider");
    }
    return context;
}

export function AuthProvider({ children }) {
  const normalize = (u) => {
    if (!u) return null;
    // Normalizar distintos esquemas: email/password -> correo/contrasenia
    const nombre = u.nombre || u.name || u.firstName || '';
    const correo = u.correo || u.email || u.usuario || '';
    const contrasenia = u.contrasenia || u.password || u.pass || '';
    const descuento = Number(u.descuento) || 0;
    return { ...u, nombre, correo, contrasenia, descuento };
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