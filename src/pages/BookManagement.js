import React, { useState, useEffect } from 'react';
import { useAuth } from '../utils/AuthContext';
import './BookManagement.css';

const BookManagement = () => {
  const { user } = useAuth();
  const [books, setBooks] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    isbn: '',
    category: '',
    quantity: 1,
    description: '',
    image: ''
  });

  useEffect(() => {
    // Load books from localStorage or initialize with sample data
    const savedBooks = localStorage.getItem('books');
    let booksData;
    if (savedBooks) {
      booksData = JSON.parse(savedBooks);
    } else {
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
    localStorage.setItem('books', JSON.stringify(updatedBooks));
  }, []);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingBook) {
      // Update existing book
      const updatedBooks = books.map(book =>
        book.id === editingBook.id
          ? { ...book, ...formData }
          : book
      );
      setBooks(updatedBooks);
      localStorage.setItem('books', JSON.stringify(updatedBooks));
    } else {
      // Add new book
      const newBook = {
        id: Date.now(),
        ...formData,
        available: parseInt(formData.quantity)
      };
      const updatedBooks = [...books, newBook];
      setBooks(updatedBooks);
      localStorage.setItem('books', JSON.stringify(updatedBooks));
    }

    // Reset form
    setFormData({
      title: '',
      author: '',
      isbn: '',
      category: '',
      quantity: 1,
      description: '',
      image: ''
    });
    setShowForm(false);
    setEditingBook(null);
  };

  const handleEdit = (book) => {
    setEditingBook(book);
    setFormData({
      title: book.title,
      author: book.author,
      isbn: book.isbn,
      category: book.category,
      quantity: book.quantity,
      description: book.description || '',
      image: book.image || ''
    });
    setShowForm(true);
  };

  const handleDelete = (bookId) => {
    if (window.confirm('Are you sure you want to delete this book?')) {
      const updatedBooks = books.filter(book => book.id !== bookId);
      setBooks(updatedBooks);
      localStorage.setItem('books', JSON.stringify(updatedBooks));
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      author: '',
      isbn: '',
      category: '',
      quantity: 1,
      description: ''
    });
    setShowForm(false);
    setEditingBook(null);
  };

  if (!user || !['admin', 'librarian'].includes(user.role)) {
    return <div className="access-denied">Access denied. You don't have permission to view this page.</div>;
  }

  return (
    <div className="book-management">
      <div className="management-header">
        <h2>Book Management</h2>
        <div className="header-actions">
          <button onClick={() => setShowForm(true)} className="add-btn">
            Add New Book
          </button>
        </div>
      </div>

      {showForm && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>{editingBook ? 'Edit Book' : 'Add New Book'}</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>Title:</label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Author:</label>
                  <input
                    type="text"
                    name="author"
                    value={formData.author}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>ISBN:</label>
                  <input
                    type="text"
                    name="isbn"
                    value={formData.isbn}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Category:</label>
                  <input
                    type="text"
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Quantity:</label>
                  <input
                    type="number"
                    name="quantity"
                    value={formData.quantity}
                    onChange={handleInputChange}
                    min="1"
                    required
                  />
                </div>
              </div>
              <div className="form-group">
                <label>Description:</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows="3"
                />
              </div>
              <div className="form-group">
                <label>Book Image URL:</label>
                <input
                  type="url"
                  name="image"
                  value={formData.image}
                  onChange={handleInputChange}
                  placeholder="https://example.com/book-image.jpg"
                />
                <small style={{color: '#666', fontSize: '12px'}}>
                  Optional: Enter a URL for the book cover image
                </small>
              </div>
              <div className="form-actions">
                <button type="submit" className="submit-btn">
                  {editingBook ? 'Update Book' : 'Add Book'}
                </button>
                <button type="button" onClick={resetForm} className="cancel-btn">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="books-table">
        <table>
          <thead>
            <tr>
              <th>Image</th>
              <th>Title</th>
              <th>Author</th>
              <th>ISBN</th>
              <th>Category</th>
              <th>Quantity</th>
              <th>Available</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {books.map(book => (
              <tr key={book.id}>
                <td>
                  <img 
                    src={book.image || 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=50&h=70&fit=crop'} 
                    alt={book.title}
                    style={{width: '50px', height: '70px', objectFit: 'cover', borderRadius: '4px'}}
                    onError={(e) => {
                      e.target.src = 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=50&h=70&fit=crop';
                    }}
                  />
                </td>
                <td>{book.title}</td>
                <td>{book.author}</td>
                <td>{book.isbn}</td>
                <td>{book.category}</td>
                <td>{book.quantity}</td>
                <td>{book.available}</td>
                <td>
                  <button onClick={() => handleEdit(book)} className="edit-btn">
                    Edit
                  </button>
                  <button onClick={() => handleDelete(book.id)} className="delete-btn">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BookManagement;