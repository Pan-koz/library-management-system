import { useEffect, useState } from 'react';

export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => onSearch(query.trim()), 400);
    return () => clearTimeout(timer);
  }, [query, onSearch]);

  return (
    <input
      type="search"
      className="form-control"
      placeholder="Search by book title or author..."
      value={query}
      onChange={e => setQuery(e.target.value)}
    />
  );
}
