import React, { useState } from 'react';
import './LoginStyle.css';
import LogoLevelUP from '../../public/image.png';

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
        <img className='Login-logo' 
           src={LogoLevelUP} 
           alt='Logo' 
           style={{width: '300px', marginBottom:'20px'}}/>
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
          <button type="button" className="login-button" onClick={GoRegister}>Iniciar Sesion</button>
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