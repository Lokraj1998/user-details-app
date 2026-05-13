import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Form, Button, Container } from 'react-bootstrap';
import { useUser } from '../context/UserContext';

const LoginForm: React.FC = () => {
  const navigate = useNavigate();
  const { loginData, updateLoginData } = useUser();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    updateLoginData({ [name]: value } as Partial<Parameters<typeof updateLoginData>[0]>);
  };

  const handleNext = () => {
    if (loginData.username && loginData.email && loginData.password) {
      navigate('/personal');
    } else {
      alert('Please fill all fields');
    }
  };

  return (
    <Container className="mt-5">
      <div className="card p-4" style={{ maxWidth: '500px', margin: '0 auto' }}>
        <h2 className="mb-4">Login Information</h2>
        <Form>
          <Form.Group className="mb-3">
            <Form.Label>Username</Form.Label>
            <Form.Control
              type="text"
              name="username"
              value={loginData.username}
              onChange={handleChange}
              placeholder="Enter username"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Email</Form.Label>
            <Form.Control
              type="email"
              name="email"
              value={loginData.email}
              onChange={handleChange}
              placeholder="Enter email"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Password</Form.Label>
            <Form.Control
              type="password"
              name="password"
              value={loginData.password}
              onChange={handleChange}
              placeholder="Enter password"
            />
          </Form.Group>

          <div className="d-flex gap-2">
            <Button variant="primary" onClick={handleNext} className="ms-auto">
              Next
            </Button>
          </div>
        </Form>
      </div>
    </Container>
  );
};

export default LoginForm;
