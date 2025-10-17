import React, { useState, useEffect } from 'react';
import { Card, Button, Container, Row, Col, Form } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import './Productos.css';

function Productos() {
  const navigate = useNavigate();
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState('Todos');

  const productos = [
    { id: 1, nombre: "Mouse Gamer RGB", precio: 29990, imagen: "https://picsum.photos/300/200?1", categoria: "Periféricos" },
    { id: 2, nombre: "Teclado Mecánico", precio: 49990, imagen: "https://picsum.photos/300/200?2", categoria: "Teclados" },
    { id: 3, nombre: "Audífonos Inalámbricos", precio: 39990, imagen: "https://picsum.photos/300/200?3", categoria: "Audio" },
    { id: 4, nombre: "Silla Gamer", precio: 99990, imagen: "https://picsum.photos/300/200?4", categoria: "Muebles" },
    { id: 5, nombre: "Silla Gamer Pro", precio: 109990, imagen: "https://picsum.photos/300/200?5", categoria: "Muebles" },
    { id: 6, nombre: "Mousepad XL", precio: 19990, imagen: "https://picsum.photos/300/200?6", categoria: "Periféricos" },
  ];

  useEffect(() => {
    localStorage.setItem("productos", JSON.stringify(productos));
  }, []);

  const productosFiltrados =
    categoriaSeleccionada === 'Todos'
      ? productos
      : productos.filter(p => p.categoria === categoriaSeleccionada);

  const categorias = ['Todos', ...new Set(productos.map(p => p.categoria))];

  return (
    <Container className="productos-container">
      <h2 className="productos-titulo">🎮 Nuestros Productos</h2>

      <div className="filtro-container">
        <Form.Group controlId="filtroCategoria" className="filtro-card">
          <Form.Label className="filtro-label">Filtrar por categoría</Form.Label>
          <Form.Select
            className="filtro-select"
            value={categoriaSeleccionada}
            onChange={(e) => setCategoriaSeleccionada(e.target.value)}
          >
            {categorias.map((cat, index) => (
              <option key={index} value={cat}>{cat}</option>
            ))}
          </Form.Select>
        </Form.Group>
      </div>

      <Row>
        {productosFiltrados.map((p) => (
          <Col key={p.id} xs={12} sm={6} md={4} lg={3} className="productos-columna">
            <Card className="producto-card">
              <Card.Img variant="top" src={p.imagen} className="producto-imagen" />
              <Card.Body>
                <Card.Title className="producto-nombre">{p.nombre}</Card.Title>
                <Card.Text className="producto-precio">
                  ${p.precio.toLocaleString()}
                </Card.Text>
                <Button
                  className="producto-boton"
                  onClick={() => navigate(`/producto/${p.id}`)}
                >
                  Ver detalles
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default Productos;
