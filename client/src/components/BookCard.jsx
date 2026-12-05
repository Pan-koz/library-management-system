import { Link } from 'react-router-dom';

export default function BookCard({ book }) {
  return (
    <div className="card h-100 shadow-sm">
      <div className="card-body">
        <h5 className="card-title">{book.title}</h5>
        <p className="text-muted mb-2">By {book.author}</p>
        <p className="mb-2">
          Genre: {book.genre?.name || 'Uncategorized'}
        </p>
        <p className="mb-3">Available copies: {book.totalCopies}</p>
        <Link to={`/books/${book.id}`} className="btn btn-primary">
          View details
        </Link>
      </div>
    </div>
  );
}
