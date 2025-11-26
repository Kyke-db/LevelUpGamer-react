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

  const API_URL = "http://100.30.118.166:8080/api/v2/user";

    const handleSubmit = async (event) => {
    event.preventDefault();

      try {
        const res = await fetch(`${API_URL}/loginINFO?email=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}`);
        if (!res.ok) throw new Error("Correo o contraseña incorrectos.");
        const usuario = await res.json();
        if (usuario && usuario.email) {
          login(usuario); 
          navigate('/Perfil'); 
        } else {
          setMensaje('Correo o contraseña incorrectos.');
        }
      } catch (err) {
        setMensaje('Correo o contraseña incorrectos.');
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