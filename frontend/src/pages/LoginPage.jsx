import React, { useState } from 'react';
import LoginForm from '../components/LoginForm.jsx';
import RegistrationForm from '../components/RegistrationForm.jsx';

import '../components/Form.css';
const LoginPage = () => {
  const [showLogin, setShowLogin] = useState(true);

  return (
    <div>
      {showLogin ? (
        <>
          <LoginForm />
          <p className="auth-toggle">
            Don't have an account?{' '}
            <button onClick={() => setShowLogin(false)} className="auth-toggle-button">Register here</button>
          </p>
        </>
      ) : (
        <>
          <RegistrationForm />
          <p className="auth-toggle">
            Already have an account?{' '}
            <button onClick={() => setShowLogin(true)} className="auth-toggle-button">Login here</button>
          </p>
        </>
      )}
    </div>
  );
};

export default LoginPage;