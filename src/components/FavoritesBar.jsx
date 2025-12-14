/**
 * FavoritesBar component - horizontal scrollable list of favorite images
 * @param {Object} props
 * @param {Array} props.favorites - Array of favorite image objects
 * @param {function} props.onRemoveFavorite - Handler for removing a favorite
 * @param {function} props.onImageClick - Handler for image click (opens modal)
 */
function FavoritesBar({ favorites, onRemoveFavorite, onImageClick }) {
  if (!favorites || favorites.length === 0) {
    return (
      <section className="favorites-bar favorites-bar--empty" aria-label="Favorites">
        <h2 className="favorites-title">Your Favorites</h2>
        <p className="favorites-empty-message">
          No favorites yet. Click the heart on any cat to add them here!
        </p>
      </section>
    );
  }

  return (
    <section className="favorites-bar" aria-label="Your favorite cats">
      <h2 className="favorites-title">Your Favorites ({favorites.length})</h2>
      <div className="favorites-scroll-container">
        {favorites.map((image) => {
          const breedName = image.breeds && image.breeds.length > 0
            ? image.breeds[0].name
            : "Cat";

          return (
            <div key={image.id} className="favorite-item">
              <button
                type="button"
                className="favorite-image-btn"
                onClick={() => onImageClick(image)}
                aria-label={`View ${breedName}`}
              >
                <img
                  src={image.url}
                  alt={`Favorite: ${breedName}`}
                  className="favorite-img"
                  loading="lazy"
                />
              </button>
              <button
                type="button"
                className="favorite-remove-btn"
                onClick={() => onRemoveFavorite(image)}
                aria-label={`Remove ${breedName} from favorites`}
              >
                &times;
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default FavoritesBar;
