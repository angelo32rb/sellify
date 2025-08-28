import React, { useEffect, useState } from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { useParams } from "react-router-dom";
import { getProductsByCategory } from "../../Services/API";

export default function Products() {
  const { categoryName } = useParams();
  const [products, setProducts] = useState([]);
  let shoppingCart =
    JSON.parse(window.localStorage.getItem("shoppingCart")) || [];

  const addToCart = (productId, productName, productPrice) => {
    const indexProduct = shoppingCart.findIndex(
      (itemInCart) =>
        itemInCart.productId === productId &&
        itemInCart.categoryName === categoryName
    );

    if (indexProduct !== -1) {
      shoppingCart[indexProduct].quantity += 1;
    } else {
      shoppingCart.push({
        categoryName,
        productId,
        productName,
        productPrice,
        quantity: 1,
      });
    }
    window.localStorage.setItem("shoppingCart", JSON.stringify(shoppingCart));
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await getProductsByCategory(categoryName);
        setProducts(response.products || []);
      } catch (error) {
        console.error("Error al obtener los productos:", error);
      }
    };

    fetchData();
  }, [categoryName]);

  return (
    <div>
      <Container className="mt-5">
        <h1>Bienvenido a la Tienda</h1>
        <Row className="mt-4">
          {products.length > 0 ? (
            products.map((producto) => (
              <Col key={producto.id} xs={12} md={6} lg={4} className="mb-4">
                <Card>
                  <Card.Img
                    variant="top"
                    src="https://via.placeholder.com/300"
                    alt={`Imagen de ${producto.nombre}`}
                  />
                  <Card.Body>
                    <Card.Title>{producto.nombre}</Card.Title>
                    <Card.Text>{producto.descripcion}</Card.Text>
                    <Card.Text>Precio: ${producto.precio}</Card.Text>
                    <Button
                      variant="primary"
                      onClick={(event) => {
                        event.preventDefault();
                        addToCart(
                          producto.id,
                          producto.nombre,
                          producto.precio
                        );
                      }}
                    >
                      Agregar al carrito
                    </Button>
                  </Card.Body>
                </Card>
              </Col>
            ))
          ) : (
            <p>No hay productos para esta categoría</p>
          )}
        </Row>
      </Container>
    </div>
  );
}
