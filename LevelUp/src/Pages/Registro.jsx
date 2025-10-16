import React, { useState } from 'react';
import './Login.css';
import { Link } from 'react-router-dom';

function Registro() {
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmarPassword, setConfirmarPassword] = useState('');
  const [esMayor, setEsMayor] = useState(false); 
  const [mensaje, setMensaje] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();

  
    if (!esMayor) {
      setMensaje(' Debes confirmar que eres mayor de 18 años para registrarte.');
      return;
    }

    if (password !== confirmarPassword) {
      setMensaje(' Las contraseñas no coinciden.');
      return;
    }

    const esDuoc = email.toLowerCase().endsWith('@duocuc.cl');
    const descuento = esDuoc ? 0.2 : 0;

    const nuevoUsuario = {
      nombre,
      email,
      password,
      descuento
    };

    const usuariosGuardados = JSON.parse(localStorage.getItem('usuarios')) || [];
    usuariosGuardados.push(nuevoUsuario);
    localStorage.setItem('usuarios', JSON.stringify(usuariosGuardados));

    setMensaje(` Registro exitoso${esDuoc ? ' (20% de descuento aplicado)' : ''}`);

   
    setNombre('');
    setEmail('');
    setPassword('');
    setConfirmarPassword('');
    setEsMayor(false);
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

        
          <div className="checkbox-container">
            <input
              type="checkbox"
              id="mayorEdad"
              checked={esMayor}
              onChange={() => setEsMayor(!esMayor)}
            />
            <label htmlFor="mayorEdad" className="login-label">
               <span> <b>Confirmo que soy mayor de 18 años</b> </span>
            </label>
          </div>

          <button className="login-button" type="submit">
            Registrar
          </button>

          {mensaje && <p className='login-mensaje'>{mensaje}</p>}

          <div>
            <span>¿Ya tienes una cuenta? </span>
            <Link to="/Login" className="login-link">Iniciar Sesión</Link>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Registro;

