import React, { createContext, useContext, useState, ReactNode } from 'react';

interface LoginData {
  username: string;
  email: string;
  password: string;
}

interface PersonalData {
  dob: string;
  address: string;
}

interface ProfessionalData {
  education: string;
  skills: string;
}

interface UserContextType {
  loginData: LoginData;
  personalData: PersonalData;
  professionalData: ProfessionalData;
  updateLoginData: (data: Partial<LoginData>) => void;
  updatePersonalData: (data: Partial<PersonalData>) => void;
  updateProfessionalData: (data: Partial<ProfessionalData>) => void;
  resetForm: () => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const initialState = {
    loginData: { username: '', email: '', password: '' },
    personalData: { dob: '', address: '' },
    professionalData: { education: '', skills: '' },
  };

  const [loginData, setLoginData] = useState(initialState.loginData);
  const [personalData, setPersonalData] = useState(initialState.personalData);
  const [professionalData, setProfessionalData] = useState(initialState.professionalData);

  const updateLoginData = (data: Partial<LoginData>) => {
    setLoginData((prev) => ({ ...prev, ...data }));
  };

  const updatePersonalData = (data: Partial<PersonalData>) => {
    setPersonalData((prev) => ({ ...prev, ...data }));
  };

  const updateProfessionalData = (data: Partial<ProfessionalData>) => {
    setProfessionalData((prev) => ({ ...prev, ...data }));
  };

  const resetForm = () => {
    setLoginData(initialState.loginData);
    setPersonalData(initialState.personalData);
    setProfessionalData(initialState.professionalData);
  };

  const value: UserContextType = {
    loginData,
    personalData,
    professionalData,
    updateLoginData,
    updatePersonalData,
    updateProfessionalData,
    resetForm,
  };

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};
