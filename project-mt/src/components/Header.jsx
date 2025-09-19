import React from 'react'
import { Col, Container, Image, Nav, Navbar, Row } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import logo from "../media/logo/logo-main.png"
import "./header.css"

const Header = () => {
  return (
    <>
    <div className="header-bg">

    
    <Container>
        <Row>
            <Col >
            <Navbar expand="lg" className="header-bg">
      <Container>
        <Navbar.Brand href="/">
            <Image src={logo} width={100} href='main-logo'/>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as ={Link} to= "/">Home</Nav.Link>  
            <Nav.Link as ={Link} to= "/about">About</Nav.Link> 
           <Nav.Link as ={Link} to= "/offers">Offers</Nav.Link>   
            </Nav> 
             <Nav className="ms-auto">         
            <Nav.Link as ={Link} to="#link">
                <input type="text" placeholder='Search here' style={{padding:"3px 150px", borderRadius:"5px", border:"solid 1px grey"}} />
            </Nav.Link>
            
            <Nav.Link as ={Link} to="/login">Log In</Nav.Link>
            <Nav.Link as ={Link} to="/register">Register</Nav.Link>
            <Nav.Link as ={Link} to="/cart">Cart</Nav.Link>
            <Nav.Link as ={Link} to="/user">User</Nav.Link>
          </Nav>        
        </Navbar.Collapse>
      </Container>
    </Navbar>
            
            </Col>
        </Row>
    </Container>
    </div>
    
    </>
  )
}

export default Header