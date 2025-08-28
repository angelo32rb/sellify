import { useState, useEffect } from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import { getCategories } from "../../Services/API";

const colours = [
  {
    color: "#496EAD",
    shadow: "rgba(73, 110, 173, 0.7)",
  },
  {
    color: "#ccb010",
    shadow: "0 0 10px rgba(255, 215, 0, 0.7)",
  },
  {
    color: "#FF6347",
    shadow: "rgba(73, 110, 173, 0.7)",
  },
];

export default function Categories() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const categoriesData = await getCategories();
        setCategories(categoriesData.categories || []);
      } catch (error) {
        // Manejo de errores
        console.error("Error al obtener las categorías:", error);
      }
    };

    fetchCategories();
  }, []);

  return (
    <div>
      <Container className="mt-5">
        <h1>Bienvenido a la Tienda</h1>
        <Row className="mt-4">
          {categories.length > 0 ? (
            categories.map((category) => (
              <Col key={category.id} xs={12} md={6} lg={4} className="mb-4">
                <Card>
                  <Card.Body>
                    <center
                      style={{
                        color:
                          colours[Math.floor(Math.random() * colours.length)]
                            .color,
                        filter: "saturate(120%)",
                        textShadow:
                          colours[Math.floor(Math.random() * colours.length)]
                            .shadow,
                      }}
                    >
                      <Card.Title>{category.categoria}</Card.Title>
                    </center>
                    <br />
                    <pre>{category.descripcion}</pre>
                    <br />
                    <center>
                      <Link to={`${category.categoriaRuta}`}>
                        <Button variant="primary">Ir a la categoría</Button>
                      </Link>
                    </center>
                  </Card.Body>
                </Card>
              </Col>
            ))
          ) : (
            <p>No hay categorías disponibles</p>
          )}
        </Row>
      </Container>
    </div>
  );
}
