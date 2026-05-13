# 🎯 Multi-Step User Details Form Application

A modern, modular React application with TypeScript that implements a multi-step form using Context API for state management and React Router for navigation.

## ✨ Features

- **4-Page Multi-Step Form**: Login → Personal → Professional → Confirmation
- **Context API State Management**: Global state without Redux
- **React Router Navigation**: Smooth transitions between pages
- **Form Validation**: Required field validation on each page
- **Data Persistence**: Form data persists when navigating back/forth
- **Bootstrap Styling**: Responsive, professional UI
- **TypeScript**: Full type safety
- **Clean Architecture**: Modular, easy to extend

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Then open `http://localhost:3000` in your browser.

## 📦 Project Structure

```
src/
├── UserContext.tsx          # Context provider & state management
├── LoginForm.tsx            # Page 1: Login form (/)
├── PersonalForm.tsx         # Page 2: Personal details (/personal)
├── ProfessionalForm.tsx     # Page 3: Professional info (/professional)
├── ConfirmationPage.tsx     # Page 4: Review & submit (/confirm)
├── App.tsx                  # Routing configuration
└── main.tsx                 # Entry point
```

## 🔄 Form Flow

```
/ (Login)
   ↓ [Next]
/personal (Personal Data)
   ↓ [Next]
/professional (Professional Data)
   ↓ [Next]
/confirm (Confirmation)
   ↓ [Submit]
Form submitted → Reset → Back to /
```

## 💾 State Structure

```typescript
{
  loginData: { username, email, password },
  personalData: { dob, address },
  professionalData: { education, skills }
}
```

## 🎨 Components

### LoginForm (Page 1)
- Username input
- Email input
- Password input
- Next button with validation

### PersonalForm (Page 2)
- Date of Birth picker
- Address text input
- Back/Next buttons

### ProfessionalForm (Page 3)
- Education input
- Skills input
- Back/Next buttons

### ConfirmationPage (Page 4)
- Review all entered data
- Masked password display
- Back button
- Submit button

## 🔧 Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

## 🛠️ Built With

- **React 19** - UI framework
- **React Router 7** - Client-side routing
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Bootstrap 5** - Styling
- **React Bootstrap** - Bootstrap components

## 📝 Usage Example

Fill the form step by step:

1. **Login Page**: Enter username, email, password → Click Next
2. **Personal Page**: Enter DOB and address → Click Next
3. **Professional Page**: Enter education and skills → Click Next
4. **Confirmation**: Review data → Click Submit

Form data is logged to console when submitted.

## 🔌 Using the Context Hook

```typescript
import { useUser } from './UserContext';

function MyComponent() {
  const { loginData, updateLoginData } = useUser();
  
  const handleChange = (e) => {
    updateLoginData({ username: e.target.value });
  };
  
  return <input value={loginData.username} onChange={handleChange} />;
}
```

## 📚 Learn More

- [React Documentation](https://react.dev)
- [React Router](https://reactrouter.com)
- [TypeScript](https://www.typescriptlang.org)
- [Bootstrap](https://getbootstrap.com)
- [Vite](https://vitejs.dev)

## 🎓 Key Concepts Demonstrated

- Context API for state management
- Custom React hooks (`useUser()`)
- React Router for navigation
- Form handling and validation
- TypeScript interfaces
- Modular component architecture
- Bootstrap integration

## 💡 Tips

- Use Back button to navigate and verify data persists
- Check browser console to see submitted data
- Modify validation in `handleNext()` functions
- Add more fields by updating UserContext interface
- Customize styling with Bootstrap classes

---

Built with ❤️ using React, TypeScript, and Vite
