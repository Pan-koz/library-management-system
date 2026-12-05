import { useEffect, useState } from 'react';
import axios from 'axios';
import BookGrid from '../components/BookGrid.jsx';
import SearchBar from '../components/SearchBar.jsx';

const API = import.meta.env.VITE_API_URL;

export default function HomePage() {
  const [search, setSearch] = useState('');
  const [genreId, setGenreId] = useState('');
  const [genres, setGenres] = useState([]);
  const [genreError, setGenreError] = useState('');

  useEffect(() => {
    axios.get(`${API}/genres`)
      .then(res => setGenres(res.data))
      .catch(() => setGenreError('Could not load genres.'));
  }, []);

  return (
    <>
      <h1 className="mb-4">Library Catalog</h1>

      <div className="row g-3 mb-4">
        <div className="col-md-8">
          <SearchBar onSearch={setSearch} />
        </div>
        <div className="col-md-4">
          <select
            className="form-select"
            value={genreId}
            onChange={e => setGenreId(e.target.value)}
          >
            <option value="">All genres</option>
            {genres.map(genre => (
              <option key={genre.id} value={genre.id}>
                {genre.name}
              </option>
            ))}
          </select>
          {genreError && <small className="text-danger">{genreError}</small>}
        </div>
      </div>

      <BookGrid search={search} genreId={genreId} />
    </>
  );
}
