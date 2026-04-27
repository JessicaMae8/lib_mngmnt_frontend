import React from 'react';
import { useAuth } from '../utils/AuthContext';
import './Dashboard.css';

const Dashboard = ({ setCurrentPage }) => {
  const { user } = useAuth();

  const getRoleDisplay = (role) => {
    switch (role) {
      case 'admin': return 'Administrator';
      case 'librarian': return 'Librarian';
      case 'student': return 'Student';
      default: return role;
    }
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="header-content">
          <h1>Library Dashboard</h1>
          <div className="user-info">
            <span>Welcome, {user.name} ({getRoleDisplay(user.role)})</span>
          </div>
        </div>
      </header>

      <main className="dashboard-main">
        <div className="dashboard-grid">
          <div className="dashboard-card">
            <div className="card-icon">📚</div>
            <h3>Browse Books</h3>
            <p>Explore our extensive collection of books across various categories</p>
            <button className="card-btn" onClick={() => setCurrentPage('books')}>Browse Collection</button>
          </div>

          <div className="dashboard-card">
            <div className="card-icon">🔍</div>
            <h3>Search Books</h3>
            <p>Find specific books using our advanced search functionality</p>
            <button className="card-btn" onClick={() => setCurrentPage('search')}>Search Books</button>
          </div>

          {(user.role === 'admin' || user.role === 'librarian') && (
            <div className="dashboard-card">
              <div className="card-icon">⚙️</div>
              <h3>Manage Books</h3>
              <p>Add, edit, and organize library books and resources</p>
              <button className="card-btn" onClick={() => setCurrentPage('manage')}>Manage Books</button>
            </div>
          )}

          {user.role === 'student' && (
            <div className="dashboard-card">
              <div className="card-icon">📖</div>
              <h3>My Books</h3>
              <p>View your borrowed books and borrowing history</p>
              <button className="card-btn" onClick={() => setCurrentPage('borrowing')}>View My Books</button>
            </div>
          )}

          {(user.role === 'admin' || user.role === 'librarian') && user.role !== 'admin' && (
            <div className="dashboard-card">
              <div className="card-icon">📊</div>
              <h3>Reports</h3>
              <p>View borrowing statistics and system reports</p>
              <button className="card-btn" onClick={() => setCurrentPage('reports')}>View Reports</button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;