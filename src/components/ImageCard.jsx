/**
 * ImageCard component - displays a single cat image with favorite toggle
 * @param {Object} props
 * @param {Object} props.image - The cat image object
 * @param {boolean} props.isFavorite - Whether this image is favorited
 * @param {function} props.onToggleFavorite - Handler for favorite toggle
 * @param {function} props.onImageClick - Handler for image click (opens modal)
 */
function ImageCard({ image, isFavorite, onToggleFavorite, onImageClick }) {
  const breedName = image.breeds && image.breeds.length > 0
    ? image.breeds[0].name
    : "Unknown Breed";

  const handleFavoriteClick = (e) => {
    e.stopPropagation();
    onToggleFavorite(image);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onImageClick(image);
    }
  };

  return (
    <article
      className="image-card"
      onClick={() => onImageClick(image)}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="button"
      aria-label={`View details for ${breedName}`}
    >
      <div className="image-card-image-container">
        <img
          src={image.url}
          alt={`A ${breedName} cat`}
          className="image-card-img"
          loading="lazy"
        />
      </div>
      <div className="image-card-content">
        <h3 className="image-card-breed">{breedName}</h3>
        <button
          type="button"
          className={`favorite-btn ${isFavorite ? "favorite-btn--active" : ""}`}
          onClick={handleFavoriteClick}
          aria-label={isFavorite ? `Remove ${breedName} from favorites` : `Add ${breedName} to favorites`}
          aria-pressed={isFavorite}
        >
          {isFavorite ? "♥" : "♡"}
        </button>
      </div>
    </article>
  );
}

export default ImageCard;
