import { Routes, Route, Link } from 'react-router-dom';
import HomePage from './pages/HomePage.jsx';
import BookDetail from './pages/BookDetail.jsx';

export default function App() {
  return (
    <>
      <nav className="navbar navbar-dark bg-primary px-4">
        <Link className="navbar-brand fw-bold" to="/">Library Management System</Link>
      </nav>
      <main className="container py-4">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/books/:id" element={<BookDetail />} />
        </Routes>
      </main>
    </>
  );
}
