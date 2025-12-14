/**
 * SearchBar component - controlled text input for filtering breeds
 * @param {Object} props
 * @param {string} props.searchTerm - Current search term
 * @param {function} props.onSearchChange - Handler for search input changes
 */
function SearchBar({ searchTerm, onSearchChange }) {
  const handleChange = (e) => {
    onSearchChange(e.target.value);
  };

  const handleClear = () => {
    onSearchChange("");
  };

  return (
    <div className="search-bar">
      <label htmlFor="breed-search" className="visually-hidden">
        Search breeds
      </label>
      <input
        type="text"
        id="breed-search"
        className="search-input"
        placeholder="Search breeds..."
        value={searchTerm}
        onChange={handleChange}
        aria-label="Search for cat breeds"
      />
      {searchTerm && (
        <button
          type="button"
          className="search-clear-btn"
          onClick={handleClear}
          aria-label="Clear search"
        >
          &times;
        </button>
      )}
    </div>
  );
}

export default SearchBar;
