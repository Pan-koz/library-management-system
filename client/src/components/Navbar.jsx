import { Link, useNavigate } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext.jsx';

export default function Navbar() {
  const { readingList } = useReadingList();
  const navigate = useNavigate();
  const isLoggedIn = Boolean(localStorage.getItem('token'));

  function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  }

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary px-4">
      <Link className="navbar-brand fw-bold" to="/">
        Library Management System
      </Link>
      <div className="ms-auto d-flex align-items-center gap-3">
        <Link className="text-white text-decoration-none" to="/reading-list">
          Reading List ({readingList.length})
        </Link>
        <Link className="text-white text-decoration-none" to="/space-booking">
          Book a Space
        </Link>
        {isLoggedIn ? (
          <button className="btn btn-light btn-sm" onClick={logout}>
            Logout
          </button>
        ) : (
          <>
            <Link className="text-white text-decoration-none" to="/login">Login</Link>
            <Link className="text-white text-decoration-none" to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}
