import React, { useState } from "react";
import HomeCarousel from "./HomeCarousel";
import { Container, Row } from "react-bootstrap";
import Product from "./Product";


let productsData = [];

const Home = () => {
  const [products, setProducts] = useState(productsData);

  
  if (products.length === 0) {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products);
      });
  }

  return (
    <>
      <HomeCarousel />
      <div className="header-bg">
      <Container className="my-4">
        <Row className="g-4">
          {products.map((item,i) => (
            <Product
              key={i}
              name={item.title}
              description={item.description}
              image={item.thumbnail}
              price={item.price}
            />
          ))}
        </Row>
      </Container>
      </div>
    </>
  );
};

export default Home;