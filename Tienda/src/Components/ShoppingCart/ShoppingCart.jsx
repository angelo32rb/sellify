import React, { useState } from "react";
import Swal from "sweetalert2";
import {
  Container,
  Row,
  Col,
  Badge,
  Card,
  Table,
  Button,
} from "react-bootstrap";

export default function ShoppingCart() {
  const [render, setRender] = useState(0);

  const shoppingCart = JSON.parse(localStorage.getItem("shoppingCart")) || [];
  const total = shoppingCart
    .reduce((acc, item) => acc + item.quantity * item.productPrice, 0)
    .toFixed(2);

  const handleDelete = (index) => {
    Swal.fire({
      title: "¿Estás seguro de borrar el producto del carrito?",
      showCancelButton: true,
      confirmButtonText: "Sí",
      cancelButtonText: "No",
    }).then((result) => {
      if (result.isConfirmed) {
        shoppingCart.splice(index, 1);
        localStorage.setItem("shoppingCart", JSON.stringify(shoppingCart));
        setRender(render + 1);
      }
    });
  };

  const handleIncreaseQuantity = (index) => {
    shoppingCart[index].quantity += 1;
    localStorage.setItem("shoppingCart", JSON.stringify(shoppingCart));
    setRender(render + 1);
  };

  const handleDecreaseQuantity = (index) => {
    if (shoppingCart[index].quantity > 1) {
      shoppingCart[index].quantity -= 1;
      localStorage.setItem("shoppingCart", JSON.stringify(shoppingCart));
      setRender(render + 1);
    } else {
      Swal.fire({
        icon: "error",
        title: "La cantidad no puede ser menor a 1",
      });
    }
  };

  return (
    <Container>
      <Row>
        <Col md={8}>
          <Card className="p-2">
            <center>
              <h5>Carrito de compras</h5>
            </center>
            <Card.Body>
              <Table striped bordered hover responsive>
                <thead>
                  <tr>
                    <th>Producto</th>
                    <th>Categoría</th>
                    <th>Cantidad</th>
                    <th>Precio unidad</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {shoppingCart.map((item, index) => (
                    <tr key={index}>
                      <td>{item.productName}</td>
                      <td>
                        {item.categoryName && (
                          <Badge variant="info">{item.categoryName}</Badge>
                        )}
                      </td>
                      <td>x{item.quantity}</td>
                      <td>{item.productPrice}</td>
                      <td>
                        <Button
                          variant="danger"
                          onClick={() => handleDelete(index)}
                        >
                          x
                        </Button>{" "}
                        <Button
                          variant="warning"
                          className="text-dark"
                          onClick={() => handleDecreaseQuantity(index)}
                        >
                          -
                        </Button>{" "}
                        <Button
                          variant="success"
                          onClick={() => handleIncreaseQuantity(index)}
                        >
                          +
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4} className="pt-3">
          <Card>
            <Card.Body>
              <h4>Productos:</h4>
              <ul>
                {shoppingCart.map((item, index) => (
                  <li key={index}>{item.productName + " x" + item.quantity}</li>
                ))}
              </ul>
              <hr />
              <h4>Total:</h4>
              <p>{total}€</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}
