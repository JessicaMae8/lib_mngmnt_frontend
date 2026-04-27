# Library Management System - Group 2

A comprehensive Library Management System built with React.js featuring User Access Control and Email Notifications.

## 🎯 Features Implemented

### 🔐 User Access Control System
- **Role-based Authentication**: Admin, Librarian, and Student roles
- **Secure Login**: Password-protected access with role validation
- **Session Management**: Persistent login sessions with localStorage
- **Access Restrictions**: Different features based on user roles

### 📚 Book Management System
- **CRUD Operations**: Create, Read, Update, Delete books
- **Book Inventory**: Track book quantities and availability
- **Category Management**: Organize books by categories
- **Search & Filter**: Advanced search by title, author, ISBN, and category

### 📖 Book Borrowing & Returning
- **Borrow Books**: Students can borrow available books with due dates
- **Return Books**: Easy return functionality with availability updates
- **Due Date Tracking**: Custom due dates with overdue alerts
- **Borrow History**: Track all borrowing transactions

### 📧 Email Notification System
- **Borrow Notifications**: Email alerts when books are borrowed
- **Return Notifications**: Confirmation emails for returned books
- **Overdue Alerts**: Notifications for overdue books
- **Mock Email Service**: Console-based email simulation

### 👥 User Roles & Permissions

#### Admin User
- Full system access
- User management (planned)
- System reports (planned)
- Book management
- All librarian features

#### Librarian User
- Book management (add/edit/delete)
- Borrowing records management
- System reports (planned)
- Book search

#### Student User
- Book search and browsing
- Book borrowing with due dates
- View personal borrowed books
- Return books

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd library-frontend
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🔑 Demo Accounts

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@library.com | admin123 |
| Librarian | librarian@library.com | lib123 |
| Student | student@library.com | stu123 |

## 📖 Sample Books Included

The system comes pre-loaded with **8 real programming and computer science books** with their **actual cover images** from Amazon:

1. **Introduction to Algorithms** - Thomas H. Cormen et al.
2. **Clean Code: A Handbook of Agile Software Craftsmanship** - Robert C. Martin
3. **The Pragmatic Programmer** - Andrew Hunt, David Thomas
4. **Design Patterns: Elements of Reusable Object-Oriented Software** - Gang of Four
5. **JavaScript: The Good Parts** - Douglas Crockford
6. **Head First Design Patterns** - Eric Freeman, Elisabeth Robson
7. **Code Complete: A Practical Handbook of Software Construction** - Steve McConnell
8. **The Clean Coder: A Code of Conduct for Professional Programmers** - Robert C. Martin

**All book covers are real images from actual published books!** 📚

## 🏗️ Project Structure

```
src/
├── components/
│   └── Navigation.js          # Main navigation component
├── pages/
│   ├── Login.js              # Authentication page
│   ├── Dashboard.js          # Role-based dashboard
│   ├── BookManagement.js     # Book CRUD operations
│   ├── BookSearch.js         # Book search and borrowing
│   └── BorrowingSystem.js    # Student borrowing interface
├── services/
│   └── EmailService.js       # Email notification service
├── utils/
│   └── AuthContext.js        # Authentication context
└── App.js                    # Main application component
```

## 🛠️ Technologies Used

- **React.js** - Frontend framework
- **CSS3** - Styling with modern design
- **localStorage** - Client-side data persistence
- **Context API** - State management
- **Responsive Design** - Mobile-friendly interface

## 📋 Core Requirements Met

✅ **User Access Control** - Role-based authentication system
✅ **Email Notifications** - Mock email service for transactions
✅ **Book Management** - Complete CRUD operations
✅ **Borrowing System** - Full borrow/return functionality
✅ **Search Functionality** - Advanced book search
✅ **Responsive UI** - Modern, mobile-friendly design

## 🔄 Data Flow

1. **Authentication**: Users login with role-based credentials
2. **Authorization**: System validates permissions for each action
3. **Book Operations**: CRUD operations with real-time updates
4. **Borrowing**: Students borrow books with due date tracking
5. **Notifications**: Email alerts for all transactions
6. **Persistence**: All data stored in localStorage

## 🧪 Testing

```bash
npm test
```

## 📦 Build for Production

```bash
npm run build
```

## 🤝 Contributing

This project was developed for Group 2's Library Management System requirements.

## 📄 License

This project is developed for educational purposes.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
