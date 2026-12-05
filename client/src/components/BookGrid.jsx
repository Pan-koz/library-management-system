import { useEffect, useState } from 'react';
import axios from 'axios';
import BookCard from './BookCard.jsx';

const API = import.meta.env.VITE_API_URL;

export default function BookGrid({ search, genreId }) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');

    axios.get(`${API}/books`, {
      params: {
        search: search || undefined,
        genreId: genreId || undefined,
        limit: 100,
      },
    })
      .then(res => {
        if (active) setBooks(res.data.data);
      })
      .catch(() => {
        if (active) setError('Unable to load books. Please try again.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => { active = false; };
  }, [search, genreId]);

  if (loading) return <p className="text-muted">Loading books...</p>;
  if (error) return <div className="alert alert-danger">{error}</div>;
  if (books.length === 0) return <p className="text-muted">No books found.</p>;

  return (
    <div className="row g-4">
      {books.map(book => (
        <div className="col-sm-6 col-lg-4" key={book.id}>
          <BookCard book={book} />
        </div>
      ))}
    </div>
  );
}
