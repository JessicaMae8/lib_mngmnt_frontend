import React, { useState, useEffect } from 'react';
import { useAuth } from '../utils/AuthContext';
import './BorrowingSystem.css';

const BorrowingSystem = () => {
  const { user } = useAuth();
  const [books, setBooks] = useState([]);
  const [borrowedBooks, setBorrowedBooks] = useState([]);
  const [selectedBook, setSelectedBook] = useState(null);
  const [dueDate, setDueDate] = useState('');

  useEffect(() => {
    // Load books and user's borrowed books
    const savedBooks = localStorage.getItem('books');
    if (savedBooks) {
      setBooks(JSON.parse(savedBooks));
    }

    const savedBorrowed = localStorage.getItem(`borrowed_${user.id}`);
    if (savedBorrowed) {
      setBorrowedBooks(JSON.parse(savedBorrowed));
    }

    // Set default due date (14 days from now)
    const today = new Date();
    today.setDate(today.getDate() + 14);
    setDueDate(today.toISOString().split('T')[0]);
  }, [user.id]);

  const handleBorrow = (book) => {
    if (book.available <= 0) return;

    const borrowRecord = {
      id: Date.now(),
      bookId: book.id,
      bookTitle: book.title,
      borrowDate: new Date().toISOString(),
      dueDate: dueDate,
      status: 'borrowed'
    };

    const updatedBorrowed = [...borrowedBooks, borrowRecord];
    setBorrowedBooks(updatedBorrowed);
    localStorage.setItem(`borrowed_${user.id}`, JSON.stringify(updatedBorrowed));

    // Update book availability
    const updatedBooks = books.map(b =>
      b.id === book.id ? { ...b, available: b.available - 1 } : b
    );
    setBooks(updatedBooks);
    localStorage.setItem('books', JSON.stringify(updatedBooks));

    // Send email notification (mock)
    console.log(`📧 Email sent to ${user.email}: You have borrowed "${book.title}". Due date: ${dueDate}`);
  };

  const handleReturn = (borrowRecord) => {
    // Update borrow record status
    const updatedBorrowed = borrowedBooks.map(record =>
      record.id === borrowRecord.id
        ? { ...record, returnDate: new Date().toISOString(), status: 'returned' }
        : record
    );
    setBorrowedBooks(updatedBorrowed);
    localStorage.setItem(`borrowed_${user.id}`, JSON.stringify(updatedBorrowed));

    // Update book availability
    const updatedBooks = books.map(book =>
      book.id === borrowRecord.bookId
        ? { ...book, available: book.available + 1 }
        : book
    );
    setBooks(updatedBooks);
    localStorage.setItem('books', JSON.stringify(updatedBooks));

    // Send email notification (mock)
    console.log(`📧 Email sent to ${user.email}: You have returned "${borrowRecord.bookTitle}".`);
  };

  const isOverdue = (dueDate) => {
    return new Date(dueDate) < new Date();
  };

  const activeBorrowedBooks = borrowedBooks.filter(record => record.status === 'borrowed');

  return (
    <div className="borrowing-system">
      <h2>My Borrowed Books</h2>

      {activeBorrowedBooks.length === 0 ? (
        <div className="no-books">
          <p>You haven't borrowed any books yet.</p>
          <p>Visit the Search page to find and borrow books.</p>
        </div>
      ) : (
        <div className="borrowed-books">
          {activeBorrowedBooks.map(record => (
            <div key={record.id} className={`borrow-card ${isOverdue(record.dueDate) ? 'overdue' : ''}`}>
              <div className="borrow-info">
                <h3>{record.bookTitle}</h3>
                <p><strong>Borrowed:</strong> {new Date(record.borrowDate).toLocaleDateString()}</p>
                <p><strong>Due Date:</strong> {new Date(record.dueDate).toLocaleDateString()}</p>
                {isOverdue(record.dueDate) && (
                  <p className="overdue-notice">⚠️ This book is overdue!</p>
                )}
              </div>
              <button
                onClick={() => handleReturn(record)}
                className="return-btn"
              >
                Return Book
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="available-books-section">
        <h3>Available Books to Borrow</h3>
        <div className="available-books">
          {books.filter(book => book.available > 0).map(book => (
            <div key={book.id} className="book-borrow-card">
              <div className="book-info">
                <h4>{book.title}</h4>
                <p>{book.author}</p>
                <p>Available: {book.available} / {book.quantity}</p>
              </div>
              <div className="borrow-controls">
                <label>Due Date:</label>
                <input
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                />
                <button
                  onClick={() => handleBorrow(book)}
                  className="borrow-btn"
                  disabled={book.available <= 0}
                >
                  Borrow
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BorrowingSystem;