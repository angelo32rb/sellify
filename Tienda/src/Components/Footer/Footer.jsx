import React from "react";
import { Container, Row, Col, Navbar } from "react-bootstrap";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer
      className="p-2"
      style={{ backgroundColor: "#f0f6fc", width: "100%", marginTop: "30px" }}
    >
      <Container>
        <Row>
          <Col md={6} className="text-center text-md-start">
            <h5>Información de la Tienda</h5>
            <p>
              Bienvenido a nuestra tienda online. Ofrecemos products de calidad
              para satisfacer tus necesidades diarias.
            </p>
          </Col>
          <Col md={6} className="text-center text-md-end">
            <h5>Enlaces a otros servicios</h5>
            <Navbar>
              <Navbar.Collapse className="justify-content-end">
                <Navbar.Text>
                  <Link className="text-dark me-3 ">Servicio 1</Link>
                  <Link className="text-dark me-3">Servicio 2</Link>
                </Navbar.Text>
              </Navbar.Collapse>
            </Navbar>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}
