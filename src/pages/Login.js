import React, { useState, useEffect } from 'react';
import { useAuth } from '../utils/AuthContext';
import './Login.css';

const Login = ({ defaultRole, onBackToLanding }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();

  useEffect(() => {
    // Pre-fill email if defaultRole is provided
    if (defaultRole) {
      const demoAccounts = {
        admin: { email: 'admin@library.com', password: 'admin123' },
        librarian: { email: 'librarian@library.com', password: 'lib123' },
        student: { email: 'student@library.com', password: 'stu123' }
      };
      
      if (demoAccounts[defaultRole]) {
        setEmail(demoAccounts[defaultRole].email);
      }
    }
  }, [defaultRole]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const result = login(email, password);
    if (!result.success) {
      setError(result.error);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        {onBackToLanding && (
          <button className="back-btn" onClick={onBackToLanding}>
            ← Back
          </button>
        )}
        <h2>Library Management System</h2>
        <h3>{defaultRole ? defaultRole.charAt(0).toUpperCase() + defaultRole.slice(1) + ' Login' : 'Login'}</h3>
        {error && <div className="error-message">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email:</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="Enter your email"
            />
          </div>
          <div className="form-group">
            <label>Password:</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="Enter your password"
            />
          </div>
          <button type="submit" className="login-btn">Login</button>
        </form>
        {defaultRole && (
          <div className="demo-hint">
            <p>Demo Account for <strong>{defaultRole}</strong>:</p>
            <p>Email: admin@library.com / librarian@library.com / student@library.com</p>
            <p>Password: admin123 / lib123 / stu123</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Login;