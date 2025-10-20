import React, { useState } from 'react';
import './Login.css'; 
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../Context/AuthContext';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mensaje, setMensaje] = useState('');
  const navigate = useNavigate();
  const { login } = useAuth(); 

  const handleSubmit = (event) => {
    event.preventDefault();

    const usuariosGuardados = JSON.parse(localStorage.getItem('usuarios')) || [];

    const usuarioEncontrado = usuariosGuardados.find(
      (u) => u.email === email && u.password === password
    );

    if (usuarioEncontrado) {
      usuarioEncontrado.descuento = Number(usuarioEncontrado.descuento) || 0;
      login(usuarioEncontrado); 
      navigate('/Perfil'); 
    } else {
      setMensaje(' Correo o contraseña incorrectos.');
    }
  };

  return (
    <div className="login-background">
      <div className="login-container">
        <h2>Login</h2>
        <form onSubmit={handleSubmit} className="login-form">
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

          <button className="login-button" type="submit">Login</button>

          {mensaje && <p className="login-mensaje">{mensaje}</p>}

          <div>
            <span>¿No tienes una cuenta? </span>
            <Link to="/Registro" className="login-link">Registrar</Link>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;