/**
 * BreedSelect component - dropdown populated from API breeds
 * @param {Object} props
 * @param {Array} props.breeds - Array of breed objects from API
 * @param {string} props.selectedBreed - Currently selected breed ID
 * @param {function} props.onBreedChange - Handler for breed selection change
 * @param {boolean} props.loading - Whether breeds are loading
 */
function BreedSelect({ breeds, selectedBreed, onBreedChange, loading }) {
  const handleChange = (e) => {
    onBreedChange(e.target.value);
  };

  return (
    <div className="breed-select-container">
      <label htmlFor="breed-select" className="breed-select-label">
        Filter by breed:
      </label>
      <select
        id="breed-select"
        className="breed-select"
        value={selectedBreed}
        onChange={handleChange}
        disabled={loading}
        aria-label="Select a cat breed"
      >
        <option value="">All Breeds</option>
        {breeds.map((breed) => (
          <option key={breed.id} value={breed.id}>
            {breed.name}
          </option>
        ))}
      </select>
    </div>
  );
}

export default BreedSelect;
