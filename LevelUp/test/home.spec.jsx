import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import Home from "../src/Pages/home";

const HomeWithRouter = () => (
  <BrowserRouter>
    <Home />
  </BrowserRouter>
);

describe("Componente Home", () => {
  it("renderiza el título correctamente", () => {
      render(<HomeWithRouter />);
      expect(screen.getByText("TU TIENDA DE CONFIANZA")).toBeInTheDocument();
    });

  it("contiene un párrafo descriptivo", () => {
      render(<HomeWithRouter />);
      expect(screen.getByText("Los mejores periféricos para potenciar tu experiencia gamer.")).toBeInTheDocument();
    });

  it('renderiza el botón "Explorar Productos"', () => {
     render(<HomeWithRouter />);
     expect(screen.getByRole("button", { name: /explorar productos/i })).toBeInTheDocument();
    });

  it("muestra sección de productos destacados", () => {
     render(<HomeWithRouter />);
     expect(screen.getByText("Nuestros Destacados")).toBeInTheDocument();
     expect(screen.getByText("Teclado RGB")).toBeInTheDocument();
     expect(screen.getByText("Mouse Gamer")).toBeInTheDocument();
     expect(screen.getByText("Audífonos Pro")).toBeInTheDocument();
    });
});
