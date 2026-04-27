import React from 'react';
import './Home.css';

const Home = () => {
  return (
    <div className="home">
      <header className="home-header">
        <div className="header-content">
          <h1>Welcome to Our Library System</h1>
        </div>
      </header>

      <main className="home-main">
        <div className="welcome-section">
          <div className="welcome-content">
            <h2>📚 Discover Your Next Great Read</h2>
            <p>
              Welcome to our comprehensive Library Management System. Here you can explore our vast collection
              of books, manage your borrowings, and discover new literary adventures. Whether you're a student
              seeking knowledge, a librarian managing resources, or an administrator overseeing operations,
              our system provides everything you need for an exceptional library experience.
            </p>
            <div className="quick-stats">
              <div className="stat-item">
                <span className="stat-number">1000+</span>
                <span className="stat-label">Books Available</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">500+</span>
                <span className="stat-label">Happy Readers</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">24/7</span>
                <span className="stat-label">Access</span>
              </div>
            </div>
          </div>
          <div className="welcome-image">
            <div className="image-placeholder">
              📖
            </div>
          </div>
        </div>

        <div className="features-section">
          <h2>Why Choose Our Library?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">📚</div>
              <h3>Extensive Collection</h3>
              <p>Access thousands of books across various genres and subjects</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>Easy Borrowing</h3>
              <p>Simple online borrowing and return system</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔍</div>
              <h3>Advanced Search</h3>
              <p>Find books quickly with our powerful search tools</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📱</div>
              <h3>24/7 Access</h3>
              <p>Access your account anytime, anywhere</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Home;