import React, { useEffect, useState } from 'react'
import { useAuth } from '../Context/AuthContext'
import { useNavigate } from 'react-router-dom'
import './Profile.css';

function Profile() {
  const { user, updateProfile, logout } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ nombre: '', correo: '', contrasenia: '' });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (user) {
      setForm({
        nombre: user.nombre || user.name || '',
        correo: user.correo || user.email || '',
        contrasenia: user.contrasenia || user.password || ''
      });
    }
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateProfile({
      ...user,
      nombre: form.nombre,
      correo: form.correo,
      contrasenia: form.contrasenia
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };
  
  if (!user) {
    return <div>Cargando perfil...</div>;
  }

  return (
    <div className="profile-background">
      <div className="profile-page"> 
        <h2>Perfil</h2>
        
        <form onSubmit={handleSubmit}>
          <div>
            <label className="modProfile-label">Nombre</label>
            <input name='nombre' value={form.nombre} onChange={handleChange} />
          </div>
          
          <div>
            <label className="modProfile-label">Correo</label>
            <input name='correo' value={form.correo} onChange={handleChange} 
            />
          </div>
          
          <div>
            <label className="modProfile-label">Contraseña</label>
            <input name='contrasenia' type='password' value={form.contrasenia} onChange={handleChange}/>
          </div>

          {saved && (
            <div className="saved-msg">
              ¡Cambios guardados!
            </div>
          )}
              
          <button type="submit">Guardar Cambios</button>
          <button 
            type="button" 
            onClick={() => { logout(); navigate('/Login'); }}
          >
            Cerrar sesión
          </button>

        </form>
      </div>
    </div>
  )
}
export default Profile;