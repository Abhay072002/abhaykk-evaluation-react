import Button from "react-bootstrap/Button";
import Col from "react-bootstrap/Col";
import Form from "react-bootstrap/Form";
import Row from "react-bootstrap/Row";
import * as formik from "formik";
import * as yup from "yup";
import { Container } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";


const Register = () => {
    
  const navigate = useNavigate();
  
  const { Formik } = formik;

  const schema = yup.object().shape({
    fullName: yup
      .string()
      .required("Pleaase enter Full Name")
      .max(20, "Full name shoudnt exceed 20 charectors"),
    email: yup
      .string()
      .required("please enter email")
      .email("please enter valid email"),
    password: yup
      .string()
      .required("please enter password")
      .min(4, "minimum 4 charectors needed"),
  });

   const handleRegister = (values, {resetForm})=>{
     const users = JSON.parse(localStorage.getItem("users")) || [];
     users.push(values)

     localStorage.setItem("users",JSON.stringify(users))
     resetForm();
     toast.success("signup sucessfull")
     navigate('/login')
   }
  return (
    <>
    <Container>
        <Row className=" justify-content-center my-5">
          <Col md={4}>
           <h3 className=' text-center'>Register</h3>
            <Formik
              validationSchema={schema}
              onSubmit={handleRegister}
              initialValues={{
                fullName: "",
                email: "",
                password: "",
              }}
            >
              {({ handleSubmit, handleChange, values, touched, errors }) => (
                <Form noValidate onSubmit={handleSubmit}>
                  <Row className="mb-3 d-flex justify-content-center align-items-center">
                    <Form.Group as={Col} controlId="validationFormik01">
                      <Form.Label>fullName</Form.Label>
                      <Form.Control
                        type="text"
                        name="fullName"
                        value={values.fullName}
                        onChange={handleChange}
                        isValid={touched.fullName && !errors.fullName}
                        isInvalid={!!errors.fullName}
                      />
                      <Form.Control.Feedback type="valid">
                        Looks good!
                      </Form.Control.Feedback>
                      <Form.Control.Feedback type="invalid">
                        {errors.fullName}
                      </Form.Control.Feedback>
                    </Form.Group>
                  </Row>
                  <Row className="mb-3 d-flex justify-content-center align-items-center">
                    <Form.Group as={Col} controlId="validationFormik02">
                      <Form.Label>email</Form.Label>
                      <Form.Control
                        type="email"
                        name="email"
                        value={values.email}
                        onChange={handleChange}
                        isValid={touched.email && !errors.email}
                        isInvalid={!!errors.email}
                      />

                      <Form.Control.Feedback>Looks good!</Form.Control.Feedback>
                    </Form.Group>
                  </Row>
                  <Row className="mb-3 d-flex justify-content-center align-items-center">
                    <Form.Group
                      as={Col}
                      
                      controlId="validationFormikUsername"
                    >
                      <Form.Label>password</Form.Label>

                      <Form.Control
                        type="password"
                        placeholder="password"
                        aria-describedby="inputGroupPrepend"
                        name="password"
                        value={values.password}
                        onChange={handleChange}
                        isInvalid={!!errors.password}
                        isValid={touched.password && !errors.password}
                      />
                      <Form.Control.Feedback type="invalid">
                        {errors.password}
                      </Form.Control.Feedback>
                    </Form.Group>
                  </Row>
                 <div className=" d-grid">
                    <Button type="submit" className="">Sign up</Button>
                 </div>
                 <div className=' d-flex justify-content-end'>
                   <Link className=' link-success' to={'/'} >Home</Link>
                 </div>
                 
                </Form>
              )}
            </Formik>
          </Col>
        </Row>
      </Container>
    </>
  )
}

export default Register