import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import axios from 'axios';

const API = import.meta.env.VITE_API_URL;

export default function BookDetail() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    axios.get(`${API}/books/${id}`)
      .then(res => {
        if (active) setBook(res.data);
      })
      .catch(() => {
        if (active) setError('Book not found or could not be loaded.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => { active = false; };
  }, [id]);

  if (loading) return <p>Loading book details...</p>;
  if (error) return <div className="alert alert-danger">{error}</div>;
  if (!book) return <p>Book not found.</p>;

  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <h1>{book.title}</h1>
        <p className="lead">By {book.author}</p>
        <hr />
        <p><strong>ISBN:</strong> {book.isbn}</p>
        <p><strong>Genre:</strong> {book.genre?.name || 'Uncategorized'}</p>
        <p><strong>Total copies:</strong> {book.totalCopies}</p>
        <p><strong>Published year:</strong> {book.publishedYear || 'Not specified'}</p>
        <p><strong>Description:</strong> {book.description || 'No description available.'}</p>
        <Link to="/" className="btn btn-outline-primary mt-3">
          Back to catalog
        </Link>
      </div>
    </div>
  );
}
