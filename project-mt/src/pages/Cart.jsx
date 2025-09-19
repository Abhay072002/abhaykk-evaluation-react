import React, { useState, useEffect } from "react";
import { Container, Table, Button } from "react-bootstrap";
import { RiDeleteBin5Fill } from "react-icons/ri";

const Cart = () => {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(storedCart);
  }, []);

  const handleRemove = (i) => {
    const updatedCart = [...cart];
    updatedCart.splice(i, 1);
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  return (
    <Container className="my-4">
      <h3>Your Cart</h3>
      {cart.length > 0 ? (
        <Table striped bordered hover>
          <thead>
            <tr>
              <th>#</th>
              <th>Image</th>
              <th>Product</th>
              <th>Price</th>
              <th>Remove</th>
            </tr>
          </thead>
          <tbody>
            {cart.map((item, i) => (
              <tr key={i}>
                <td>{i + 1}</td>
                <td>
                  <img src={item.image} alt={item.name} width="50" />
                </td>
                <td>{item.name}</td>               
                <td>${item.price}</td>
                <td>
                  <RiDeleteBin5Fill  onClick={() => handleRemove(i)} />
                   
                 
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      ) : (
        <p>Your cart is empty</p>
      )}
    </Container>
  );
};

export default Cart;