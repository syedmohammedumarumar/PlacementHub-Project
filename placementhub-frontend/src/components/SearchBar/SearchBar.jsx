import React, { useState, useEffect } from 'react';
import { Search, X } from 'lucide-react';
import './SearchBar.css';

const SearchBar = ({
  placeholder = 'Search...',
  onSearch,
  debounceTime = 300,
  className = '',
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handler = setTimeout(() => {
      if (onSearch) {
        onSearch(query);
      }
    }, debounceTime);

    return () => {
      clearTimeout(handler);
    };
  }, [query, debounceTime, onSearch]);

  const handleClear = () => {
    setQuery('');
  };

  return (
    <div className={`search-bar-group ${className}`}>
      <span className="search-bar-icon">
        <Search size={18} />
      </span>
      <input
        type="text"
        className="search-bar-input"
        placeholder={placeholder}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      {query && (
        <button className="search-bar-clear" onClick={handleClear} aria-label="Clear search">
          <X size={16} />
        </button>
      )}
    </div>
  );
};

export default SearchBar;
