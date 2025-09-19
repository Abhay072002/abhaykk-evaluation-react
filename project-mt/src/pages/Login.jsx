import React, { useState } from 'react'
import Button from "react-bootstrap/Button";
import Col from "react-bootstrap/Col";
import Form from "react-bootstrap/Form";
import Row from "react-bootstrap/Row";
import { Container } from "react-bootstrap";
import { Link, useNavigate } from 'react-router-dom';
 import { toast } from 'react-toastify';


const LogIn = () => {

   const navigate = useNavigate();
  const [loginInfo,setLoginInfo] = useState({
    email:'',
    password:''
  });


  const handleChange = (e) =>{
   const { name, value } = e.target;
  setLoginInfo({
    ...loginInfo,
    [name]: value
  });
  }

  const handleLogin = (e) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem("users"));
    const user = users.find((user)=>user.email === loginInfo.email)
    if(!user){
      toast.error("invalid credintial");
      return;
    }
    if(user.password !== loginInfo.password){
      toast.error("invalid credintial");
      return;
    }
    toast.success("Login succesfull");
    navigate('/dashboard')
    
  }
  return (
    <>
      <Container>
        <Row className=" justify-content-center my-5">
          <Col md={4}>
          <h3 className=' text-center'>Log in</h3>
            <Form>
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Email address</Form.Label>
        <Form.Control type="email" placeholder="Enter email" name='email' onChange={(event)=>handleChange(event)}/>
        <Form.Text className="text-muted">
          We'll never share your email with anyone else.
        </Form.Text>
      </Form.Group>

      <Form.Group className="mb-3" controlId="formBasicPassword">
        <Form.Label>Password</Form.Label>
        <Form.Control type="password" placeholder="Password" name='password' onChange={(event)=>handleChange(event)} />
      </Form.Group>
      <div  className=' d-grid'>
         <Button variant="primary" type="submit" onClick={(event)=>handleLogin(event)}> Submit</Button>
      </div>
      <div className='text-center'>
        if you dont have an account , <Link to="/register">signup</Link>
      </div>
    </Form>
            
             
              
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default LogIn