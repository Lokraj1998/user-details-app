import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Form, Button, Container } from 'react-bootstrap';
import { useUser } from '../context/UserContext';

const PersonalForm: React.FC = () => {
  const navigate = useNavigate();
  const { personalData, updatePersonalData } = useUser();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    updatePersonalData({ [name]: value } as Partial<Parameters<typeof updatePersonalData>[0]>);
  };

  const handleNext = () => {
    if (personalData.dob && personalData.address) {
      navigate('/professional');
    } else {
      alert('Please fill all fields');
    }
  };

  const handleBack = () => {
    navigate('/');
  };

  return (
    <Container className="mt-5">
      <div className="card p-4" style={{ maxWidth: '500px', margin: '0 auto' }}>
        <h2 className="mb-4">Personal Information</h2>
        <Form>
          <Form.Group className="mb-3">
            <Form.Label>Date of Birth</Form.Label>
            <Form.Control
              type="date"
              name="dob"
              value={personalData.dob}
              onChange={handleChange}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Address</Form.Label>
            <Form.Control
              type="text"
              name="address"
              value={personalData.address}
              onChange={handleChange}
              placeholder="Enter address"
            />
          </Form.Group>

          <div className="d-flex gap-2">
            <Button variant="secondary" onClick={handleBack}>
              Back
            </Button>
            <Button variant="primary" onClick={handleNext} className="ms-auto">
              Next
            </Button>
          </div>
        </Form>
      </div>
    </Container>
  );
};

export default PersonalForm;
