import { Link } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext.jsx';

export default function BookCard({ book }) {
  const { readingList, addBook, removeBook } = useReadingList();
  const isAdded = readingList.some(item => item.id === book.id);

  return (
    <div className="card h-100 shadow-sm">
      <div className="card-body">
        <h5 className="card-title">{book.title}</h5>
        <p className="text-muted mb-2">By {book.author}</p>
        <p className="mb-2">Genre: {book.genre?.name || 'Uncategorized'}</p>
        <p className="mb-3">Available copies: {book.totalCopies}</p>
        <div className="d-flex gap-2 flex-wrap">
          <Link to={`/books/${book.id}`} className="btn btn-primary">
            View details
          </Link>
          <button
            className={`btn ${isAdded ? 'btn-outline-danger' : 'btn-outline-primary'}`}
            onClick={() => isAdded ? removeBook(book.id) : addBook(book)}
          >
            {isAdded ? 'Remove from list' : 'Add to reading list'}
          </button>
        </div>
      </div>
    </div>
  );
}
