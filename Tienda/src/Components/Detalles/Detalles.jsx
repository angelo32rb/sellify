import React, { useState, useEffect } from "react";
import { Card, Form, Button, Row, Col } from "react-bootstrap";

export default function Detalles() {
  const [render, setRender] = useState(0);
  const [formData, setFormData] = useState({
    name: "",
    secondName: "",
    lastNames: "",
    address: "",
    floorNumbers: "",
    city: "",
    province: "",
    postalCode: "",
    mobileNumber: "",
    dni: "",
  });
  const shippingDetails =
    JSON.parse(localStorage.getItem("shippingDetails")) || {};

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    window.localStorage.setItem("shippingDetails", JSON.stringify(formData));
    setRender(render + 1);
  };
  return (
    <Row>
      <Col md={8}>
        <Card>
          <Card.Header>
            <h4>Detalles de envío</h4>
          </Card.Header>
          <Card.Body>
            <Form onSubmit={handleSubmit}>
              <Form.Group controlId="name">
                <Form.Label>Nombre</Form.Label>
                <Form.Control
                  type="text"
                  name="name"
                  onChange={handleChange}
                  required
                />
              </Form.Group>

              <Form.Group controlId="secondName">
                <Form.Label>Segundo Nombre</Form.Label>
                <Form.Control
                  type="text"
                  name="secondName"
                  onChange={handleChange}
                  required
                />
              </Form.Group>

              <Form.Group controlId="lastNames">
                <Form.Label>Apellidos</Form.Label>
                <Form.Control
                  type="text"
                  name="lastNames"
                  onChange={handleChange}
                  required
                />
              </Form.Group>

              <Form.Group controlId="address">
                <Form.Label>Calle</Form.Label>
                <Form.Control
                  type="text"
                  name="address"
                  onChange={handleChange}
                  required
                />
              </Form.Group>

              <Form.Group controlId="floorNumbers">
                <Form.Label>Piso / Número Bajo / Puerta (opcional)</Form.Label>
                <Form.Control
                  type="text"
                  name="floorNumbers"
                  onChange={handleChange}
                />
              </Form.Group>

              <Form.Group controlId="city">
                <Form.Label>Ciudad</Form.Label>
                <Form.Control
                  type="text"
                  name="city"
                  onChange={handleChange}
                  required
                />
              </Form.Group>

              <Form.Group controlId="province">
                <Form.Label>Provincia</Form.Label>
                <Form.Control
                  type="text"
                  name="province"
                  onChange={handleChange}
                  required
                />
              </Form.Group>

              <Form.Group controlId="postalCode">
                <Form.Label>Código Postal</Form.Label>
                <Form.Control
                  type="text"
                  name="postalCode"
                  onChange={handleChange}
                  required
                />
              </Form.Group>

              <Form.Group controlId="mobileNumber">
                <Form.Label>Número de Móvil</Form.Label>
                <Form.Control
                  type="text"
                  name="mobileNumber"
                  onChange={handleChange}
                  required
                />
              </Form.Group>

              <Form.Group controlId="dni">
                <Form.Label>DNI</Form.Label>
                <Form.Control
                  type="text"
                  name="dni"
                  onChange={handleChange}
                  required
                />
              </Form.Group>

              <Button variant="primary" type="submit">
                Guardar
              </Button>
            </Form>
          </Card.Body>
        </Card>
      </Col>
      <Col md={4}>
        <Card>
          <Card.Header>
            <h4>Información de envío</h4>
          </Card.Header>
          <Card.Body>
            <p>
              <strong>Nombre:</strong> {shippingDetails.name}
            </p>
            <p>
              <strong>Segundo Nombre:</strong> {shippingDetails.secondName}
            </p>
            <p>
              <strong>Apellidos:</strong> {shippingDetails.lastNames}
            </p>
            <p>
              <strong>Calle:</strong> {shippingDetails.address}
            </p>
            {shippingDetails.floorNumbers && (
              <p>
                <strong>Piso / Número Bajo / Puerta</strong>{" "}
                {shippingDetails.floorNumbers}
              </p>
            )}
            <p>
              <strong>Ciudad</strong> {shippingDetails.city}
            </p>
            <p>
              <strong>Provincia</strong> {shippingDetails.province}
            </p>
            <p>
              <strong>Código Postal</strong> {shippingDetails.postalCode}
            </p>
            <p>
              <strong>Número de móvil</strong> {shippingDetails.mobileNumber}
            </p>
            <p>
              <strong>DNI</strong> {shippingDetails.dni}
            </p>
          </Card.Body>
        </Card>
      </Col>
    </Row>
  );
}
