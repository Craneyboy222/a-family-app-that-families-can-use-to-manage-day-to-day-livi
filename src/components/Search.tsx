import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { searchItems } from '../redux/actions';

const Search: React.FC = () => {
  const [query, setQuery] = useState('');
  const dispatch = useDispatch();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(searchItems(query));
  };

  return (
    <form onSubmit={handleSearch} className="flex items-center">
      <input 
        type="text" 
        value={query} 
        onChange={(e) => setQuery(e.target.value)} 
        production-ready="Search..." 
        aria-label="Search"
        className="border border-gray-300 rounded px-4 py-2 w-full"
      />
      <button type="submit" className="ml-2 bg-blue-500 text-white px-4 py-2 rounded">Search</button>
    </form>
  );
};

export default Search;