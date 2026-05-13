import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Container } from 'react-bootstrap';
import { useUser } from '../context/UserContext';

const ConfirmationPage: React.FC = () => {
  const navigate = useNavigate();
  const { loginData, personalData, professionalData, resetForm } = useUser();

  const handleBack = () => {
    navigate('/professional');
  };

  const handleSubmit = () => {
    console.log('Form submitted:', {
      loginData,
      personalData,
      professionalData,
    });
    alert('Form submitted successfully!');
    resetForm();
    navigate('/');
  };

  return (
    <Container className="mt-5">
      <div className="card p-4" style={{ maxWidth: '600px', margin: '0 auto' }}>
        <h2 className="mb-4">Confirm Your Details</h2>

        <div className="mb-4">
          <h5 className="text-primary">Login Information</h5>
          <p>
            <strong>Username:</strong> {loginData.username}
          </p>
          <p>
            <strong>Email:</strong> {loginData.email}
          </p>
          <p>
            <strong>Password:</strong> {'*'.repeat(loginData.password.length)}
          </p>
        </div>

        <div className="mb-4">
          <h5 className="text-primary">Personal Information</h5>
          <p>
            <strong>Date of Birth:</strong> {personalData.dob}
          </p>
          <p>
            <strong>Address:</strong> {personalData.address}
          </p>
        </div>

        <div className="mb-4">
          <h5 className="text-primary">Professional Information</h5>
          <p>
            <strong>Education:</strong> {professionalData.education}
          </p>
          <p>
            <strong>Skills:</strong> {professionalData.skills}
          </p>
        </div>

        <div className="d-flex gap-2">
          <Button variant="secondary" onClick={handleBack}>
            Back
          </Button>
          <Button variant="success" onClick={handleSubmit} className="ms-auto">
            Submit
          </Button>
        </div>
      </div>
    </Container>
  );
};

export default ConfirmationPage;
