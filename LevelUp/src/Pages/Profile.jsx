import React, { useEffect, useState } from 'react'
import { useAuth } from '../Context/AuthContext'
import { useNavigate } from 'react-router-dom'
import './Profile.css';

function Profile() {
  const { user, updateProfile, logout } = useAuth();
  const navigate = useNavigate();

  //para los datos del perfil
  const [form, setForm] = useState({ nombre: '', correo: '', contrasenia: '' });
  const [saved, setSaved] = useState(false);

  //para el sistema de puntos
  const[codReferencial_input, setcodReferencial_input] = useState('');
  const[mensajecanjeo, setmensajecanjeo] = useState(''); 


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

  const handlecanjecode = () => {
    if(!codReferencial_input.trim()){
      setmensajecanjeo('Escribe un codigo primero.');
      return;
    }
    if(codReferencial_input === user.micoderefencial){
      setmensajecanjeo('No puedes utilizar tu propio codigo.');
      return;
    }

    const puntosganados = 50;
    const puntosaniadidos = (user.levelPoints || 0) + puntosganados;

    updateProfile({
    ...user,
    levelPoints: puntosaniadidos
    });

    setmensajecanjeo('Canje realizado, total de ${puntosaniadidos} levelPoints. ');
    setcodReferencial_input('');
    setTimeout(()=> setmensajecanjeo(''),3000);
  };

  if (!user) {
    return <div>Cargando perfil...</div>;
  }

  return (
    <div className="profile-background">
      <div className="profile-page"> 
        <h2>Perfil</h2>

        <div className='container'>
          <h3>levelPoints</h3>
          <div className="levelup_info">
            <p>Tus Puntos: <strong>{user.levelPoints || 0}</strong></p>
            <p className="text_referencial">
              Tu codigo referencial: <span className='code'>{user.micoderefencial}</span>
            </p>
          </div>
        

        <div className="section_canjee">
          <label className="referencial_label">Tienes algun codigo?</label>
          <div className="canjee_input">
            <input 
              placeholder='Ingrese el codigo'
              value={codReferencial_input}
              onChange={(e)=> setcodReferencial_input(e.target.value)}
            />
            <button type='button' onClick={handlecanjecode} className='btn_canjee'>Canjear</button>
          </div>
          {mensajecanjeo && <p className='msg_canjee'>{mensajecanjeo}</p>}
        </div>
      </div>
        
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