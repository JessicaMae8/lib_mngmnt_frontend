import React, { useState, useEffect } from 'react';
import { useAuth } from '../utils/AuthContext';
import './BookSearch.css';

const BookSearch = () => {
  const { user } = useAuth();
  const [books, setBooks] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredBooks, setFilteredBooks] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [dueDate, setDueDate] = useState('');

  useEffect(() => {
    // Load books from localStorage
    const savedBooks = localStorage.getItem('books');
    if (savedBooks) {
      setBooks(JSON.parse(savedBooks));
      setFilteredBooks(JSON.parse(savedBooks));
    }

    // Set default due date (14 days from now)
    const today = new Date();
    today.setDate(today.getDate() + 14);
    setDueDate(today.toISOString().split('T')[0]);
  }, []);

  useEffect(() => {
    let filtered = books;

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(book =>
        book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
        book.isbn.includes(searchTerm)
      );
    }

    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(book => book.category === selectedCategory);
    }

    setFilteredBooks(filtered);
  }, [searchTerm, selectedCategory, books]);

  const handleBorrow = (book) => {
    if (book.available <= 0) return;

    const borrowedBooks = JSON.parse(localStorage.getItem(`borrowed_${user.id}`) || '[]');
    const borrowRecord = {
      id: Date.now(),
      bookId: book.id,
      bookTitle: book.title,
      borrowDate: new Date().toISOString(),
      dueDate: dueDate,
      status: 'borrowed'
    };

    const updatedBorrowed = [...borrowedBooks, borrowRecord];
    localStorage.setItem(`borrowed_${user.id}`, JSON.stringify(updatedBorrowed));

    // Update book availability
    const updatedBooks = books.map(b =>
      b.id === book.id ? { ...b, available: b.available - 1 } : b
    );
    setBooks(updatedBooks);
    localStorage.setItem('books', JSON.stringify(updatedBooks));

    // Send email notification (mock)
    console.log(`📧 Email sent to ${user.email}: You have borrowed "${book.title}". Due date: ${dueDate}`);
    alert(`Successfully borrowed "${book.title}"! Due date: ${dueDate}`);
  };

  const categories = ['all', ...new Set(books.map(book => book.category))];

  return (
    <div className="book-search">
      <h2>Search Books</h2>

      <div className="search-controls">
        <div className="search-input">
          <input
            type="text"
            placeholder="Search by title, author, or ISBN..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="category-filter">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            {categories.map(category => (
              <option key={category} value={category}>
                {category === 'all' ? 'All Categories' : category}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="search-results">
        {filteredBooks.length === 0 ? (
          <div className="no-results">
            <p>No books found matching your search criteria.</p>
          </div>
        ) : (
          <div className="books-grid">
            {filteredBooks.map(book => (
              <div key={book.id} className="book-card">
                <div className="book-header">
                  <h3>{book.title}</h3>
                  <span className="book-category">{book.category}</span>
                </div>
                <div className="book-details">
                  <p><strong>Author:</strong> {book.author}</p>
                  <p><strong>ISBN:</strong> {book.isbn}</p>
                  <p><strong>Available:</strong> {book.available} / {book.quantity}</p>
                  {book.description && (
                    <p><strong>Description:</strong> {book.description}</p>
                  )}
                </div>
                <div className="book-actions">
                  {user.role === 'student' && (
                    <>
                      <input
                        type="date"
                        value={dueDate}
                        onChange={(e) => setDueDate(e.target.value)}
                        min={new Date().toISOString().split('T')[0]}
                        className="due-date-input"
                      />
                      <button
                        className={`borrow-btn ${book.available === 0 ? 'disabled' : ''}`}
                        disabled={book.available === 0}
                        onClick={() => handleBorrow(book)}
                      >
                        {book.available === 0 ? 'Not Available' : 'Borrow Book'}
                      </button>
                    </>
                  )}
                  {(user.role === 'admin' || user.role === 'librarian') && (
                    <button className="borrow-btn disabled" disabled>
                      Admin/Librarian View
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default BookSearch;