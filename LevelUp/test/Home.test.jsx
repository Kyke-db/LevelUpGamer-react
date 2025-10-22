import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Home from '../src/Pages/home';

// Wrapper para proporcionar el router necesario
const HomeWithRouter = () => (
  <BrowserRouter>
    <Home />
  </BrowserRouter>
);

describe('Home Component', () => {
  it('renders main heading', () => {
    render(<HomeWithRouter />);
    expect(screen.getByText('TU TIENDA DE CONFIANZA')).toBeInTheDocument();
  });

  it('renders featured products section', () => {
    render(<HomeWithRouter />);
    expect(screen.getByText('Nuestros Destacados')).toBeInTheDocument();
  });

  it('displays product cards', () => {
    render(<HomeWithRouter />);
    expect(screen.getByText('Teclado RGB')).toBeInTheDocument();
    expect(screen.getByText('Mouse Gamer')).toBeInTheDocument();
    expect(screen.getByText('Audífonos Pro')).toBeInTheDocument();
  });

  it('has a functional explore products button', () => {
    render(<HomeWithRouter />);
    const exploreButton = screen.getByText('Explorar Productos');
    expect(exploreButton).toBeInTheDocument();
  });
});