import { Link } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext.jsx';

export default function ReadingListPage() {
  const { readingList, removeBook, clearReadingList } = useReadingList();

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>My Reading List</h1>
        {readingList.length > 0 && (
          <button className="btn btn-outline-danger" onClick={clearReadingList}>
            Clear List
          </button>
        )}
      </div>

      {readingList.length === 0 ? (
        <p>Your reading list is empty. <Link to="/">Browse books</Link>.</p>
      ) : (
        <div className="list-group">
          {readingList.map(book => (
            <div key={book.id}
              className="list-group-item d-flex justify-content-between align-items-center">
              <div>
                <strong>{book.title}</strong>
                <div className="text-muted">By {book.author}</div>
              </div>
              <button className="btn btn-sm btn-outline-danger"
                onClick={() => removeBook(book.id)}>
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
