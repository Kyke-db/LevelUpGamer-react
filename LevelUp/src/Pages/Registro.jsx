import React, { useState } from 'react';
import './Login.css';
import { Link } from 'react-router-dom';

const API_URL = "http://100.30.118.166:8080/api/v2/user";

function Registro() {
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmarPassword, setConfirmarPassword] = useState('');
  const [esMayor, setEsMayor] = useState(false); 
  const [mensaje, setMensaje] = useState('');
  const [telefono, setTelefono] = useState('');
  const [direccion, setDireccion] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!esMayor) {
      setMensaje(' Debes confirmar que eres mayor de 18 años para registrarte.');
      return;
    }
    if (password !== confirmarPassword) {
      setMensaje(' Las contraseñas no coinciden.');
      return;
    }

    try {
      const res = await fetch(`${API_URL}/add?direccion=${encodeURIComponent(direccion)}&telefono=${encodeURIComponent(telefono)}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre,
          email,
          password,
          activo: true
        })
      });
      if (!res.ok) throw new Error("Error al registrar usuario");
      setMensaje('Registro exitoso');
      setNombre('');
      setEmail('');
      setPassword('');
      setConfirmarPassword('');
      setEsMayor(false);
      setTelefono('');
      setDireccion('');
    } catch (err) {
      setMensaje('Error al registrar usuario');
    }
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

        
          <div>
            <label className='login-label'>Teléfono:</label>
            <input
              type="text"
              className='login-input'
              value={telefono}
              onChange={(e) => setTelefono(e.target.value)}
            />
          </div>
          <div>
            <label className='login-label'>Dirección:</label>
            <input
              type="text"
              className='login-input'
              value={direccion}
              onChange={(e) => setDireccion(e.target.value)}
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

