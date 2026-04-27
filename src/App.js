import React, { useState } from 'react';
import { AuthProvider, useAuth } from './utils/AuthContext';
import { DarkModeProvider } from './utils/DarkModeContext';
import Navigation from './components/Navigation';
import LandingPage from './components/LandingPage';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import BookList from './pages/BookList';
import BookManagement from './pages/BookManagement';
import BookSearch from './pages/BookSearch';
import BorrowingSystem from './pages/BorrowingSystem';
import './App.css';

function AppContent() {
  const { user, loading } = useAuth();
  const [currentPage, setCurrentPage] = useState('home');

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  if (!user) {
    return <LandingPage />;
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home />;
      case 'dashboard':
        return <Dashboard setCurrentPage={setCurrentPage} />;
      case 'books':
        return <BookList />;
      case 'search':
        return <BookSearch />;
      case 'manage':
        return <BookManagement />;
      case 'borrowing':
        return <BorrowingSystem />;
      default:
        return <Home />;
    }
  };

  return (
    <div className="App">
      <Navigation currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main className="main-content">
        {renderPage()}
      </main>
    </div>
  );
}

function App() {
  return (
    <DarkModeProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </DarkModeProvider>
  );
}

export default App;
