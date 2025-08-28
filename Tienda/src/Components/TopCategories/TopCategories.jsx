import { Container, Row, Col, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

export default function TopCategories() {
  return (
    <div>
      <div className="bg-light p-5 text-center">
        <Container>
          <Row className="align-items-center">
            <Col md={6} className="text-md-start mb-4 mb-md-0">
              <h1 className="display-4">
                Lorem ipsum dolor sit amet consectetur
              </h1>
              <p className="lead">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Pariatur, magnam? Lorem ipsum, dolor sit amet consectetur
                adipisicing elit. Iusto, consectetur.
              </p>
              <Link to={"/categorias"}>
                <Button variant="primary">
                  ¡Descubre nuestras categorías!
                </Button>
              </Link>
            </Col>
            <Col md={6} className="text-md-end">
              <img
                src="https://via.placeholder.com/400x400"
                alt="Imagen de la Tienda"
                className="img-fluid"
              />
            </Col>
          </Row>
        </Container>
      </div>
    </div>
  );
}
