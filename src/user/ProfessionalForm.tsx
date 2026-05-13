import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Form, Button, Container } from 'react-bootstrap';
import { useUser } from '../context/UserContext';

const ProfessionalForm: React.FC = () => {
  const navigate = useNavigate();
  const { professionalData, updateProfessionalData } = useUser();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    updateProfessionalData({ [name]: value } as Partial<Parameters<typeof updateProfessionalData>[0]>);
  };

  const handleNext = () => {
    if (professionalData.education && professionalData.skills) {
      navigate('/confirm');
    } else {
      alert('Please fill all fields');
    }
  };

  const handleBack = () => {
    navigate('/personal');
  };

  return (
    <Container className="mt-5">
      <div className="card p-4" style={{ maxWidth: '500px', margin: '0 auto' }}>
        <h2 className="mb-4">Professional Information</h2>
        <Form>
          <Form.Group className="mb-3">
            <Form.Label>Education</Form.Label>
            <Form.Control
              type="text"
              name="education"
              value={professionalData.education}
              onChange={handleChange}
              placeholder="Enter education (e.g., Bachelor of Science)"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Skills</Form.Label>
            <Form.Control
              type="text"
              name="skills"
              value={professionalData.skills}
              onChange={handleChange}
              placeholder="Enter skills (comma separated)"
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

export default ProfessionalForm;
