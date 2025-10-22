import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Profile from '../src/Pages/Profile';
import { AuthContext } from '../src/Context/AuthContext';

// Mock del contexto de autenticación
const mockAuthContext = {
  user: {
    nombre: 'Test User',
    correo: 'test@example.com',
    contrasenia: '********'
  },
  updateProfile: vi.fn(),
  logout: vi.fn(),
  loading: false,
  error: null
};

// Componente wrapper para proporcionar el contexto necesario
const ProfileWithRouter = () => (
  <BrowserRouter>
    <AuthContext.Provider value={mockAuthContext}>
      <Profile />
    </AuthContext.Provider>
  </BrowserRouter>
);

describe('Profile Component', () => {
  beforeEach(() => {
    // Limpiar todos los mocks antes de cada test
    vi.clearAllMocks();
  });

  it('renders profile form with user data', () => {
    render(<ProfileWithRouter />);
    
    // Verificar que el título está presente
    expect(screen.getByText('Perfil')).toBeInTheDocument();
    
    // Verificar que los campos del formulario contienen los datos del usuario
    const nombreInput = screen.getByDisplayValue('Test User');
    const correoInput = screen.getByDisplayValue('test@example.com');
    
    expect(nombreInput).toBeInTheDocument();
    expect(correoInput).toBeInTheDocument();
  });

  it('updates profile when form is submitted', async () => {
    render(<ProfileWithRouter />);
    
    // Obtener los campos del formulario
    const nombreInput = screen.getByDisplayValue('Test User');
    const correoInput = screen.getByDisplayValue('test@example.com');
    const submitButton = screen.getByText('Guardar Cambios');
    
    // Cambiar valores de los campos
    fireEvent.change(nombreInput, { target: { value: 'Updated Name' } });
    fireEvent.change(correoInput, { target: { value: 'updated@example.com' } });
    
    // Enviar el formulario
    fireEvent.click(submitButton);
    
    // Verificar que updateProfile fue llamado con los nuevos valores
    expect(mockAuthContext.updateProfile).toHaveBeenCalledWith(expect.objectContaining({
      nombre: 'Updated Name',
      correo: 'updated@example.com'
    }));
  });

  it('logs out when logout button is clicked', () => {
    render(<ProfileWithRouter />);
    
    // Encontrar y hacer clic en el botón de cerrar sesión
    const logoutButton = screen.getByText('Cerrar sesión');
    fireEvent.click(logoutButton);
    
    // Verificar que la función logout fue llamada
    expect(mockAuthContext.logout).toHaveBeenCalled();
  });

  it('shows loading state when user is not available', () => {
    // Renderizar con un contexto sin usuario
    render(
      <BrowserRouter>
        <AuthContext.Provider value={{ ...mockAuthContext, user: null }}>
          <Profile />
        </AuthContext.Provider>
      </BrowserRouter>
    );
    
    // Verificar que se muestra el mensaje de carga
    expect(screen.getByText('Cargando perfil...')).toBeInTheDocument();
  });
});