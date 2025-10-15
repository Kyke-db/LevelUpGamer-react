import React, { useState } from 'react';
import './LoginStyle.css';

function Login() {
  const [email, setEmail] = useState();
  const [password, setPassword] = useState();

  const handleSubmit = (event) => {
    event.preventDefault();
    alert(`Email: ${email}\nPassword: ${password}`);
  };

  return (
    <div className="login-background">
      <div className="login-container">
        <h2>Login</h2>
        <form onSubmit={handleSubmit} className="login-form">
          <div>
            <label className='login-label'>Correo:</label>
            <input
              type="email" className='login-input'
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
          </div>
          <div>
            <label className='login-label'>Contraseña:</label>
            <input
              type="password" className='login-input'
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
            />
          </div>
          <button className="login-button">Login</button>
          <div>
            <span>No tienes una cuenta? </span>
            <a href='/Registro' className='login-link'>Registrar</a>
          </div>
        </form>
      </div>
  </div>
  );
}

export default Login;