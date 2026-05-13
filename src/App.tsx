import { Routes, Route, Navigate } from 'react-router-dom';
import { UserProvider } from './context/UserContext';
import LoginForm from './user/LoginForm';
import PersonalForm from './user/PersonalForm';
import ProfessionalForm from './user/ProfessionalForm';
import ConfirmationPage from './user/ConfirmationPage';

function App() {
  return (
    <UserProvider>
      <Routes>
        <Route path="/" element={<LoginForm />} />
        <Route path="/personal" element={<PersonalForm />} />
        <Route path="/professional" element={<ProfessionalForm />} />
        <Route path="/confirm" element={<ConfirmationPage />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </UserProvider>
  );
}

export default App;
