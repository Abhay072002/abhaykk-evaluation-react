import React, { useState } from "react";
import { Col, Card, Button } from "react-bootstrap";

const Product = ({ name, description, image, price }) => {
  const [cart, setCart] = useState([]);

  const handleAddToCart = () => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    const updatedCart = [...storedCart, { name, image, price }];

    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  return (
    <Col md={6} lg={4} xl={3} className="mb-4">
      <Card className="w-100">
        <Card.Img variant="top" src={image} alt={name} />
        <Card.Body>
          <Card.Title className="fs-4 text-dark">{name}</Card.Title>
          <Card.Text>{description}</Card.Text>
          <h5>${price}</h5>
          <Button variant="primary" onClick={handleAddToCart}>
            Add to Cart
          </Button>
        </Card.Body>
      </Card>
    </Col>
  );
};

export default Product;