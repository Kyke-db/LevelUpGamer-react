import React, { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext(null);

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth debe usarse dentro de un AuthProvider");
    }
    return context;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const raw = localStorage.getItem('usuarioActivo');
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (user) localStorage.setItem('usuarioActivo', JSON.stringify(user));
    else localStorage.removeItem('usuarioActivo');
  }, [user]);

  const login = (userData) => setUser(userData);
  const logout = () => setUser(null);
  const updateProfile = (updates) => setUser(prev => (prev ? { ...prev, ...updates } : prev));

  return (
    <AuthContext.Provider value={{ user, login, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}