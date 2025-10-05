import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate, useLocation, Navigate } from 'react-router-dom';
import './App.css';
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';
import BookListFinal from './components/Book/BookListFinal';
import AddBookForm from './components/Book/AddBookForm';
import BookDetails from './components/Book/BookDetails';
import AppHeader from './components/Header/AppHeader';

const AppLayout: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem('token'));

  const handleLogin = () => {
    setIsLoggedIn(true);
    navigate('/books');
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userName');
    setIsLoggedIn(false);
    navigate('/login');
  };

  useEffect(() => {
    if (!isLoggedIn && !['/login', '/register'].includes(location.pathname)) {
      navigate('/login');
    }
  }, [isLoggedIn, location.pathname, navigate]);

  if (!isLoggedIn) {
    return (
      <div className="auth-container">
        <div className="auth-box">
          <h1 style={{ textAlign: 'center', color: '#2c5530', marginBottom: '0.5rem' }}>
            Добро пожаловать в Soulleaf!
          </h1>
          <p style={{ textAlign: 'center', color: '#666', marginBottom: '2rem' }}>
            Твой читательский дневник.
          </p>
          <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="/login" element={<Login onLogin={handleLogin} />} />
            <Route path="/register" element={<Register onLogin={handleLogin} />} />
          </Routes>
        </div>
      </div>
    );
  }

  return (
    <div>
      <AppHeader onLogout={handleLogout} />
      <div className="main-content">
        <Routes>
          <Route path="/" element={<Navigate to="/books" replace />} />
          <Route path="/books" element={
            <BookListFinal
              onBookSelect={(book) => navigate(`/books/${book.id}`)}
              onAddNewBook={() => navigate('/books/new')}
            />
          } />
          <Route path="/books/new" element={<AddBookForm />} />
          <Route path="/books/:id" element={<BookDetails />} />
        </Routes>
      </div>
    </div>
  );
};

function App() {
  return (
    <Router>
      <AppLayout />
    </Router>
  );
}

export default App;