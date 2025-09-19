import React from 'react'
import Carousel from 'react-bootstrap/Carousel';
import Carousel1 from "../media/carousels/Carousel1.jpg"
import Carousel2 from "../media/carousels/Carousel2.jpg"
import { Image } from 'react-bootstrap';

const HomeCarousel = () => {
  return (
    <>
     <Carousel>
      <Carousel.Item>
        <Image src={Carousel1} className=' w-100'/>
        <Carousel.Caption>
          <p>Nulla vitae elit libero, a pharetra augue mollis interdum.</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
       <Image src={Carousel2} className=' w-100' />
        <Carousel.Caption>
          <h3>Second slide label</h3>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
    </>
  )
}

export default HomeCarousel