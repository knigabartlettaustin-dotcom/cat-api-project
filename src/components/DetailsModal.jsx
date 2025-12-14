import { useEffect, useRef } from "react";

/**
 * DetailsModal component - displays enlarged image and breed details
 * @param {Object} props
 * @param {Object} props.image - The cat image object to display
 * @param {boolean} props.isOpen - Whether the modal is open
 * @param {function} props.onClose - Handler for closing the modal
 * @param {boolean} props.isFavorite - Whether this image is favorited
 * @param {function} props.onToggleFavorite - Handler for favorite toggle
 */
function DetailsModal({ image, isOpen, onClose, isFavorite, onToggleFavorite }) {
  const modalRef = useRef(null);
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (isOpen && closeButtonRef.current) {
      closeButtonRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  const handleOverlayClick = (e) => {
    if (e.target === modalRef.current) {
      onClose();
    }
  };

  if (!isOpen || !image) return null;

  const breed = image.breeds && image.breeds.length > 0 ? image.breeds[0] : null;

  return (
    <div
      className="modal-overlay"
      ref={modalRef}
      onClick={handleOverlayClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div className="modal-content">
        <button
          ref={closeButtonRef}
          type="button"
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Close modal"
        >
          &times;
        </button>

        <div className="modal-image-container">
          <img
            src={image.url}
            alt={breed ? `A ${breed.name} cat` : "A cat"}
            className="modal-image"
          />
        </div>

        <div className="modal-details">
          {breed ? (
            <>
              <h2 id="modal-title" className="modal-breed-name">{breed.name}</h2>

              {breed.description && (
                <p className="modal-description">{breed.description}</p>
              )}

              <div className="modal-info-grid">
                {breed.temperament && (
                  <div className="modal-info-item">
                    <strong>Temperament:</strong>
                    <span>{breed.temperament}</span>
                  </div>
                )}

                {breed.origin && (
                  <div className="modal-info-item">
                    <strong>Origin:</strong>
                    <span>{breed.origin}</span>
                  </div>
                )}

                {breed.life_span && (
                  <div className="modal-info-item">
                    <strong>Lifespan:</strong>
                    <span>{breed.life_span} years</span>
                  </div>
                )}

                {breed.weight && breed.weight.metric && (
                  <div className="modal-info-item">
                    <strong>Weight:</strong>
                    <span>{breed.weight.metric} kg</span>
                  </div>
                )}
              </div>

              {breed.wikipedia_url && (
                <a
                  href={breed.wikipedia_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="modal-wiki-link"
                >
                  Learn more on Wikipedia
                </a>
              )}
            </>
          ) : (
            <h2 id="modal-title" className="modal-breed-name">Unknown Breed</h2>
          )}

          <button
            type="button"
            className={`modal-favorite-btn ${isFavorite ? "modal-favorite-btn--active" : ""}`}
            onClick={() => onToggleFavorite(image)}
            aria-pressed={isFavorite}
          >
            {isFavorite ? "♥ Remove from Favorites" : "♡ Add to Favorites"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default DetailsModal;
