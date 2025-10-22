import React, { useState, useEffect } from 'react';
import { Card, Button, Container, Row, Col, Form } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import './Productos.css';

function Productos() {
  const navigate = useNavigate();
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState('Todos');

  const productos = [
    { id: 1, nombre: "Mouse Gamer RGB", precio: 29990, imagen: "https://media.spdigital.cl/thumbnails/products/5rq6eedr_aa395897_thumbnail_512.png", categoria: "Periféricos" },
    { id: 2, nombre: "Teclado Mecánico", precio: 49990, imagen: "https://bodegaoportunidades.cl/cdn/shop/files/1_1.webp?v=1731533250", categoria: "Teclados" },
    { id: 3, nombre: "Audífonos Inalámbricos", precio: 39990, imagen: "https://xtech-frontend.s3.amazonaws.com/media/img/XTH-614_Image_Color.png", categoria: "Audio" },
    { id: 4, nombre: "Silla Gamer", precio: 99990, imagen: "https://cdnx.jumpseller.com/hypelegend/image/15690436/WHITE-RGB.png?1701708440", categoria: "Muebles" },
    { id: 5, nombre: "Silla Gamer Pro", precio: 109990, imagen: "https://cl-cenco-pim-resizer.ecomm.cencosud.com/unsafe/adaptive-fit-in/3840x0/filters:quality(75)/prd-cl/product-medias/MK1QLIYUHG/7991e6ed-caeb-432a-a12b-9e258aa7d8df/1688641389311-MK1QLIYUHG-1-1.png", categoria: "Muebles" },
    { id: 6, nombre: "Mousepad XL", precio: 19990, imagen: "https://webapi3.adata.com/storage/product/frontline_ii_xl_pd_03_2000x2000.png", categoria: "Periféricos" },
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
      <h2 className="productos-titulo">Nuestros Productos</h2>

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
