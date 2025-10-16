import React, { useState } from 'react';
import './Login.css'; // Usa el mismo estilo que tu login
import Login from './Login';
import { Link } from 'react-router-dom';


function Registro() {
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmarPassword, setConfirmarPassword] = useState('');
  const [mensaje, setMensaje] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();

    // Validar contraseñas
    if (password !== confirmarPassword) {
      setMensaje('❌ Las contraseñas no coinciden.');
      return;
    }

    // Verificar correo DUOC
    const esDuoc = email.toLowerCase().endsWith('@duocuc.cl');
    const descuento = esDuoc ? 20 : 0;

    // Crear objeto usuario
    const nuevoUsuario = {
      nombre,
      email,
      password,
      descuento
    };

    // Guardar en localStorage
    const usuariosGuardados = JSON.parse(localStorage.getItem('usuarios')) || [];
    usuariosGuardados.push(nuevoUsuario);
    localStorage.setItem('usuarios', JSON.stringify(usuariosGuardados));

    // Mensaje de confirmación
    setMensaje(`✅ Registro exitoso${esDuoc ? ' (20% de descuento aplicado)' : ''}`);

    // Limpiar campos
    setNombre('');
    setEmail('');
    setPassword('');
    setConfirmarPassword('');
  };

  return (
    <div className="login-background">
      <div className="login-container">
        <h2>Registro</h2>
        <form onSubmit={handleSubmit} className="login-form">
          <div>
            <label className='login-label'>Nombre:</label>
            <input
              type="text"
              className='login-input'
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              required
            />
          </div>
          <div>
            <label className='login-label'>Correo:</label>
            <input
              type="email"
              className='login-input'
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div>
            <label className='login-label'>Contraseña:</label>
            <input
              type="password"
              className='login-input'
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <div>
            <label className='login-label'>Confirmar Contraseña:</label>
            <input
              type="password"
              className='login-input'
              value={confirmarPassword}
              onChange={(e) => setConfirmarPassword(e.target.value)}
              required
            />
          </div>

          <button className="login-button">Registrar</button>

          {mensaje && <p className='login-mensaje'>{mensaje}</p>}

          <div>
            <span>¿Ya tienes una cuenta? </span>
            <Link to="/Login" className="login-link">Iniciar Sesíon</Link> {/* 👈 usa Link */}
          </div>
        </form>
      </div>
    </div>
  );
}

export default Registro;
