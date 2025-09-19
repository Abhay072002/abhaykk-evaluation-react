
import { Col, Container, Row } from "react-bootstrap";
import Table from "react-bootstrap/Table";
import { useNavigate } from "react-router-dom";
import { MdDelete } from "react-icons/md";
import { useEffect, useState } from "react";
const User = () => {
  const [users, setUsers] = useState([]);
  const navigate = useNavigate()
  

  useEffect(() => {
  const usersList = JSON.parse(localStorage.getItem("users")) || [];
  setUsers(usersList);
  console.log("inside useEffect");
  return () => {
    console.log("component unmounted");
  };
}, []);

  const handleDelete =(i) =>{
    const updatedUsers = [...users];
    updatedUsers.splice(i,1);
    setUsers(updatedUsers)
    localStorage.setItem("users",JSON.stringify(updatedUsers))
  }
  

  return (
    <>
      <Container>
        <Row>
          <Col>
            <h3>Users Data</h3>
            <Table striped bordered hover>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Full Name</th>
                  <th>Email</th>
                  <th>Status</th>
                  <th>Delete</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user,i)=>(
               <tr key={i}>
                  <td>{i+1}</td>
                  <td>{user.fullName}</td>
                  <td>{user.email}</td>
                  <td>Active</td>
                  <td><MdDelete onClick={()=>handleDelete(i)} /></td>
                </tr>
                ))}
                
              </tbody>
            </Table>
          </Col>
        </Row>
        <Row>
          <Col>
          <button onClick={()=> navigate("/")} >Home</button>
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default User;
