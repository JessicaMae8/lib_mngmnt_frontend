import React, { useState } from 'react';
import '../styles/LandingPage.css';
import Login from '../pages/Login';

export default function LandingPage() {
  const [showLogin, setShowLogin] = useState(false);
  const [loginRole, setLoginRole] = useState(null);

  const handleAdminTest = () => {
    setLoginRole('admin');
    setShowLogin(true);
  };

  const handleLibrarianTest = () => {
    setLoginRole('librarian');
    setShowLogin(true);
  };

  const handleStudentTest = () => {
    setLoginRole('student');
    setShowLogin(true);
  };

  if (showLogin) {
    return <Login defaultRole={loginRole} onBackToLanding={() => setShowLogin(false)} />;
  }

  return (
    <div className="landing-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-background"></div>
        <div className="hero-overlay"></div>
        
        <div className="hero-content">
          <h1>Welcome to our Library</h1>
          <p>
            Our Library lets users browse, borrow, and view books easily. 
            It's designed to make library access simple, fast, and well-organized.
          </p>

          <div className="hero-buttons">
            <button className="test-btn admin-test" onClick={handleAdminTest}>
              Admin
            </button>
            <button className="test-btn librarian-test" onClick={handleLibrarianTest}>
              Librarian
            </button>
            <button className="test-btn student-test" onClick={handleStudentTest}>
              Student
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="features-container">
          <h2>Key Features</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-badge admin-badge">ADMIN</div>
              <div className="feature-icon">👥</div>
              <h3>Student CRUD</h3>
              <p>Create, Read, Update, and Delete student information with ease. Manage student profiles and records efficiently.</p>
            </div>
            <div className="feature-card">
              <div className="feature-badge system-badge">SYSTEM</div>
              <div className="feature-icon">🔐</div>
              <h3>Log & Role-Based Access</h3>
              <p>Secure login system with role-based access control. Different permissions for Admin, Librarian, and Student users.</p>
            </div>
            <div className="feature-card">
              <div className="feature-badge librarian-badge">LIBRARIAN</div>
              <div className="feature-icon">📚</div>
              <h3>Book Management</h3>
              <p>Browse, search, and manage a vast collection of books with real covers and detailed information.</p>
            </div>
            <div className="feature-card">
              <div className="feature-badge student-badge">STUDENT</div>
              <div className="feature-icon">📤</div>
              <h3>Borrowing System</h3>
              <p>Simple and efficient book borrowing and returning system for all users.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
