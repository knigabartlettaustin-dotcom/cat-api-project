import ImageCard from "./ImageCard";

/**
 * ImageGrid component - renders a responsive grid of ImageCards
 * @param {Object} props
 * @param {Array} props.images - Array of cat image objects
 * @param {Array} props.favorites - Array of favorite image IDs
 * @param {function} props.onToggleFavorite - Handler for favorite toggle
 * @param {function} props.onImageClick - Handler for image click
 * @param {boolean} props.loading - Whether images are loading
 * @param {string} props.error - Error message if fetch failed
 */
function ImageGrid({
  images,
  favorites,
  onToggleFavorite,
  onImageClick,
  loading,
  error
}) {
  if (loading) {
    return (
      <div className="image-grid-status">
        <div className="loading-spinner" aria-label="Loading cats..."></div>
        <p>Loading adorable cats...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="image-grid-status image-grid-error">
        <p className="error-message">{error}</p>
      </div>
    );
  }

  if (!images || images.length === 0) {
    return (
      <div className="image-grid-status">
        <p>No cats found. Try a different breed or search term.</p>
      </div>
    );
  }

  return (
    <section className="image-grid" aria-label="Cat images gallery">
      {images.map((image) => (
        <ImageCard
          key={image.id}
          image={image}
          isFavorite={favorites.some((fav) => fav.id === image.id)}
          onToggleFavorite={onToggleFavorite}
          onImageClick={onImageClick}
        />
      ))}
    </section>
  );
}

export default ImageGrid;
