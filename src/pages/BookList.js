import React, { useState, useEffect } from 'react';
import { useAuth } from '../utils/AuthContext';
import './BookList.css';

const BookList = () => {
  const { user } = useAuth();
  const [books, setBooks] = useState([]);
  const [filteredBooks, setFilteredBooks] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('title');
  const [searchTerm, setSearchTerm] = useState('');
  const [categories, setCategories] = useState(['all']);

  useEffect(() => {
    // Load books from localStorage
    const savedBooks = localStorage.getItem('books');
    let booksData;
    if (savedBooks) {
      booksData = JSON.parse(savedBooks);
    } else {
      // Initialize with sample books if none exist
      booksData = [
        {
          id: 1,
          title: 'Introduction to Algorithms',
          author: 'Thomas H. Cormen, Charles E. Leiserson, Ronald L. Rivest, Clifford Stein',
          isbn: '978-0262033848',
          category: 'Computer Science',
          quantity: 5,
          available: 3,
          description: 'Comprehensive textbook covering the full spectrum of modern algorithms',
          image: 'https://images-na.ssl-images-amazon.com/images/I/41SNoh5ZhOL._SX376_BO1,204,203,200_.jpg'
        },
        {
          id: 2,
          title: 'Clean Code: A Handbook of Agile Software Craftsmanship',
          author: 'Robert C. Martin',
          isbn: '978-0132350884',
          category: 'Programming',
          quantity: 3,
          available: 2,
          description: 'A handbook of agile software craftsmanship',
          image: 'https://images-na.ssl-images-amazon.com/images/I/51E2055ZGUL._SX376_BO1,204,203,200_.jpg'
        },
        {
          id: 3,
          title: 'The Pragmatic Programmer',
          author: 'Andrew Hunt, David Thomas',
          isbn: '978-0201616224',
          category: 'Programming',
          quantity: 4,
          available: 4,
          description: 'Your journey to mastery',
          image: 'https://images-na.ssl-images-amazon.com/images/I/41HXiIojloL._SX376_BO1,204,203,200_.jpg'
        },
        {
          id: 4,
          title: 'Design Patterns: Elements of Reusable Object-Oriented Software',
          author: 'Erich Gamma, Richard Helm, Ralph Johnson, John Vlissides',
          isbn: '978-0201633610',
          category: 'Software Engineering',
          quantity: 2,
          available: 1,
          description: 'Elements of reusable object-oriented software',
          image: 'https://images-na.ssl-images-amazon.com/images/I/51szD9HC9pL._SX376_BO1,204,203,200_.jpg'
        },
        {
          id: 5,
          title: 'JavaScript: The Good Parts',
          author: 'Douglas Crockford',
          isbn: '978-0596517748',
          category: 'Programming',
          quantity: 6,
          available: 5,
          description: 'A guide to the best features of JavaScript',
          image: 'https://images-na.ssl-images-amazon.com/images/I/5166ztxN-hL._SX376_BO1,204,203,200_.jpg'
        },
        {
          id: 6,
          title: 'Head First Design Patterns',
          author: 'Eric Freeman, Elisabeth Robson',
          isbn: '978-0596007126',
          category: 'Software Engineering',
          quantity: 4,
          available: 3,
          description: 'A brain-friendly guide to design patterns',
          image: 'https://images-na.ssl-images-amazon.com/images/I/61APhXCksuL._SX376_BO1,204,203,200_.jpg'
        },
        {
          id: 7,
          title: 'Code Complete: A Practical Handbook of Software Construction',
          author: 'Steve McConnell',
          isbn: '978-0735619678',
          category: 'Software Engineering',
          quantity: 3,
          available: 2,
          description: 'A practical handbook of software construction',
          image: 'https://images-na.ssl-images-amazon.com/images/I/51E0hJGDyYL._SX376_BO1,204,203,200_.jpg'
        },
        {
          id: 8,
          title: 'The Clean Coder: A Code of Conduct for Professional Programmers',
          author: 'Robert C. Martin',
          isbn: '978-0137081073',
          category: 'Programming',
          quantity: 4,
          available: 4,
          description: 'A code of conduct for professional programmers',
          image: 'https://images-na.ssl-images-amazon.com/images/I/51E2055ZGUL._SX376_BO1,204,203,200_.jpg'
        },
        {
          id: 9,
          title: 'Python for Data Analysis',
          author: 'Wes McKinney',
          isbn: '978-1491957660',
          category: 'Data Science',
          quantity: 5,
          available: 4,
          description: 'Data manipulation with Pandas',
          image: 'https://images-na.ssl-images-amazon.com/images/I/51Xw3M5H64L._SX376_BO1,204,203,200_.jpg'
        },
        {
          id: 10,
          title: 'Machine Learning with Python',
          author: 'Sebastian Raschka',
          isbn: '978-1783555130',
          category: 'Data Science',
          quantity: 3,
          available: 2,
          description: 'Build intelligent systems with Python',
          image: 'https://images-na.ssl-images-amazon.com/images/I/51Pv8-A3DDL._SX376_BO1,204,203,200_.jpg'
        },
        {
          id: 11,
          title: 'Eloquent JavaScript',
          author: 'Marijn Haverbeke',
          isbn: '978-1593279508',
          category: 'Programming',
          quantity: 4,
          available: 3,
          description: 'A modern introduction to programming',
          image: 'https://images-na.ssl-images-amazon.com/images/I/51InjxHuWAL._SX376_BO1,204,203,200_.jpg'
        },
        {
          id: 12,
          title: 'The Pragmatic Programmer: Your Journey to Mastery',
          author: 'Dave Thomas, Andy Hunt',
          isbn: '978-0201616224',
          category: 'Programming',
          quantity: 3,
          available: 3,
          description: 'Best practices for professional development',
          image: 'https://images-na.ssl-images-amazon.com/images/I/41HXiIojloL._SX376_BO1,204,203,200_.jpg'
        },
        {
          id: 13,
          title: 'DevOps Handbook',
          author: 'Gene Kim, Patrick Debois',
          isbn: '978-1942788003',
          category: 'Software Engineering',
          quantity: 2,
          available: 1,
          description: 'How to build and operate software systems',
          image: 'https://images-na.ssl-images-amazon.com/images/I/51L3QXQYG9L._SX376_BO1,204,203,200_.jpg'
        },
        {
          id: 14,
          title: 'Building Microservices',
          author: 'Sam Newman',
          isbn: '978-1491950357',
          category: 'Software Engineering',
          quantity: 3,
          available: 3,
          description: 'Designing fine-grained systems',
          image: 'https://images-na.ssl-images-amazon.com/images/I/51aLJqhM82L._SX376_BO1,204,203,200_.jpg'
        },
        {
          id: 15,
          title: 'The Art of Computer Programming',
          author: 'Donald E. Knuth',
          isbn: '978-0201896831',
          category: 'Computer Science',
          quantity: 2,
          available: 2,
          description: 'The definitive work on algorithms',
          image: 'https://images-na.ssl-images-amazon.com/images/I/41Vo-6pRfuL._SX376_BO1,204,203,200_.jpg'
        },
        {
          id: 16,
          title: 'Cracking the Coding Interview',
          author: 'Gayle Laakmann McDowell',
          isbn: '978-0984782857',
          category: 'Programming',
          quantity: 6,
          available: 5,
          description: '189 Programming Questions and Solutions',
          image: 'https://images-na.ssl-images-amazon.com/images/I/41oYsXjMPwL._SX376_BO1,204,203,200_.jpg'
        },
        {
          id: 17,
          title: 'Cloud Native Patterns',
          author: 'Cornelia Davis',
          isbn: '978-1617294631',
          category: 'Software Engineering',
          quantity: 3,
          available: 2,
          description: 'Designing change-tolerant software',
          image: 'https://images-na.ssl-images-amazon.com/images/I/51A8j-vbmxL._SX376_BO1,204,203,200_.jpg'
        },
        {
          id: 18,
          title: 'HTML5 and CSS3 Responsive Web Design',
          author: 'Ben Frain',
          isbn: '978-1491978061',
          category: 'Web Development',
          quantity: 4,
          available: 4,
          description: 'Building modern responsive websites',
          image: 'https://images-na.ssl-images-amazon.com/images/I/51XlOQ70f0L._SX376_BO1,204,203,200_.jpg'
        },
        {
          id: 19,
          title: 'Refactoring: Improving the Design of Existing Code',
          author: 'Martin Fowler',
          isbn: '978-0201485677',
          category: 'Programming',
          quantity: 2,
          available: 2,
          description: 'Making legacy code better',
          image: 'https://images-na.ssl-images-amazon.com/images/I/41inm0Jw5rL._SX376_BO1,204,203,200_.jpg'
        },
        {
          id: 20,
          title: 'The C Programming Language',
          author: 'Brian W. Kernighan, Dennis M. Ritchie',
          isbn: '978-0131103627',
          category: 'Programming',
          quantity: 3,
          available: 3,
          description: 'The definitive C reference',
          image: 'https://images-na.ssl-images-amazon.com/images/I/41vkpYnpCCL._SX376_BO1,204,203,200_.jpg'
        }
      ];
      localStorage.setItem('books', JSON.stringify(booksData));
    }

    // Automatically update with real book covers
    const realBookImages = {
      1: 'https://images-na.ssl-images-amazon.com/images/I/41SNoh5ZhOL._SX376_BO1,204,203,200_.jpg',
      2: 'https://images-na.ssl-images-amazon.com/images/I/51E2055ZGUL._SX376_BO1,204,203,200_.jpg',
      3: 'https://images-na.ssl-images-amazon.com/images/I/41HXiIojloL._SX376_BO1,204,203,200_.jpg',
      4: 'https://images-na.ssl-images-amazon.com/images/I/51szD9HC9pL._SX376_BO1,204,203,200_.jpg',
      5: 'https://images-na.ssl-images-amazon.com/images/I/5166ztxN-hL._SX376_BO1,204,203,200_.jpg',
      6: 'https://images-na.ssl-images-amazon.com/images/I/61APhXCksuL._SX376_BO1,204,203,200_.jpg',
      7: 'https://images-na.ssl-images-amazon.com/images/I/51E0hJGDyYL._SX376_BO1,204,203,200_.jpg',
      8: 'https://images-na.ssl-images-amazon.com/images/I/51E2055ZGUL._SX376_BO1,204,203,200_.jpg',
      9: 'https://images-na.ssl-images-amazon.com/images/I/51Xw3M5H64L._SX376_BO1,204,203,200_.jpg',
      10: 'https://images-na.ssl-images-amazon.com/images/I/51Pv8-A3DDL._SX376_BO1,204,203,200_.jpg',
      11: 'https://images-na.ssl-images-amazon.com/images/I/51InjxHuWAL._SX376_BO1,204,203,200_.jpg',
      12: 'https://images-na.ssl-images-amazon.com/images/I/41HXiIojloL._SX376_BO1,204,203,200_.jpg',
      13: 'https://images-na.ssl-images-amazon.com/images/I/51L3QXQYG9L._SX376_BO1,204,203,200_.jpg',
      14: 'https://images-na.ssl-images-amazon.com/images/I/51aLJqhM82L._SX376_BO1,204,203,200_.jpg',
      15: 'https://images-na.ssl-images-amazon.com/images/I/41Vo-6pRfuL._SX376_BO1,204,203,200_.jpg',
      16: 'https://images-na.ssl-images-amazon.com/images/I/41oYsXjMPwL._SX376_BO1,204,203,200_.jpg',
      17: 'https://images-na.ssl-images-amazon.com/images/I/51A8j-vbmxL._SX376_BO1,204,203,200_.jpg',
      18: 'https://images-na.ssl-images-amazon.com/images/I/51XlOQ70f0L._SX376_BO1,204,203,200_.jpg',
      19: 'https://images-na.ssl-images-amazon.com/images/I/41inm0Jw5rL._SX376_BO1,204,203,200_.jpg',
      20: 'https://images-na.ssl-images-amazon.com/images/I/41vkpYnpCCL._SX376_BO1,204,203,200_.jpg'
    };

    const updatedBooks = booksData.map(book => ({
      ...book,
      image: realBookImages[book.id] || book.image
    }));

    setBooks(updatedBooks);
    setFilteredBooks(updatedBooks);
    const uniqueCategories = ['all', ...new Set(updatedBooks.map(book => book.category))];
    setCategories(uniqueCategories);
    localStorage.setItem('books', JSON.stringify(updatedBooks));
  }, []);

  useEffect(() => {
    let filtered = [...books];

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(book =>
        book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
        book.category.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(book => book.category === selectedCategory);
    }

    // Sort books
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'title':
          return a.title.localeCompare(b.title);
        case 'author':
          return a.author.localeCompare(b.author);
        case 'category':
          return a.category.localeCompare(b.category);
        case 'available':
          return b.available - a.available;
        default:
          return 0;
      }
    });

    setFilteredBooks(filtered);
  }, [books, searchTerm, selectedCategory, sortBy]);

  const handleBorrow = (book) => {
    if (book.available <= 0 || user.role !== 'student') return;

    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + 14); // 14 days from now

    const borrowedBooks = JSON.parse(localStorage.getItem(`borrowed_${user.id}`) || '[]');
    const borrowRecord = {
      id: Date.now(),
      bookId: book.id,
      bookTitle: book.title,
      borrowDate: new Date().toISOString(),
      dueDate: dueDate.toISOString(),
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
    console.log(`📧 Email sent to ${user.email}: You have borrowed "${book.title}". Due date: ${dueDate.toLocaleDateString()}`);
    alert(`Successfully borrowed "${book.title}"! Due date: ${dueDate.toLocaleDateString()}`);
  };

  return (
    <div className="book-list">
      <div className="list-header">
        <h2>Library Book Catalog</h2>
        <p>Browse our complete collection of {books.length} books</p>
      </div>

      <div className="filters-section">
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search by title, author, or category..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="filter-controls">
          <div className="filter-group">
            <label>Category:</label>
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

          <div className="filter-group">
            <label>Sort by:</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="title">Title</option>
              <option value="author">Author</option>
              <option value="category">Category</option>
              <option value="available">Availability</option>
            </select>
          </div>
        </div>
      </div>

      <div className="books-summary">
        <div className="summary-item">
          <span className="summary-number">{books.length}</span>
          <span className="summary-label">Total Books</span>
        </div>
        <div className="summary-item">
          <span className="summary-number">{books.reduce((sum, book) => sum + book.available, 0)}</span>
          <span className="summary-label">Available</span>
        </div>
        <div className="summary-item">
          <span className="summary-number">{books.reduce((sum, book) => sum + (book.quantity - book.available), 0)}</span>
          <span className="summary-label">Borrowed</span>
        </div>
        <div className="summary-item">
          <span className="summary-number">{categories.length - 1}</span>
          <span className="summary-label">Categories</span>
        </div>
      </div>

      <div className="books-container">
        {filteredBooks.length === 0 ? (
          <div className="no-books">
            <p>No books found matching your criteria.</p>
            <p>Try adjusting your search or filters.</p>
          </div>
        ) : (
          <div className="books-grid">
            {filteredBooks.map(book => (
              <div key={book.id} className="book-item">
                <div className="book-image">
                  <img 
                    src={book.image || 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&h=400&fit=crop'} 
                    alt={book.title}
                    onError={(e) => {
                      e.target.src = 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&h=400&fit=crop';
                    }}
                  />
                </div>
                <div className="book-content">
                  <div className="book-header">
                    <h3>{book.title}</h3>
                    <span className={`availability ${book.available > 0 ? 'available' : 'unavailable'}`}>
                      {book.available > 0 ? `${book.available} available` : 'Not available'}
                    </span>
                  </div>

                  <div className="book-details">
                    <p><strong>Author:</strong> {book.author}</p>
                    <p><strong>Category:</strong> {book.category}</p>
                    <p><strong>ISBN:</strong> {book.isbn}</p>
                    <p><strong>Total Copies:</strong> {book.quantity}</p>
                    {book.description && (
                      <p><strong>Description:</strong> {book.description}</p>
                    )}
                  </div>

                  <div className="book-actions">
                    {user.role === 'student' && (
                      <button
                        className={`borrow-btn ${book.available === 0 ? 'disabled' : ''}`}
                        disabled={book.available === 0}
                        onClick={() => handleBorrow(book)}
                      >
                        {book.available === 0 ? 'Not Available' : 'Borrow Book'}
                      </button>
                    )}
                    {(user.role === 'admin' || user.role === 'librarian') && (
                      <div className="admin-info">
                        <span>Admin/Librarian View</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default BookList;