import { useState, useEffect, useCallback } from "react";
import { useLocalStorage } from "./hooks/useLocalStorage";
import Banner from "./components/Banner";
import SearchBar from "./components/SearchBar";
import BreedSelect from "./components/BreedSelect";
import ImageGrid from "./components/ImageGrid";
import FavoritesBar from "./components/FavoritesBar";
import DetailsModal from "./components/DetailsModal";
import Pagination from "./components/Pagination";
import "./styles/main.css";

const API_BASE_URL = "https://api.thecatapi.com/v1";
const IMAGES_PER_PAGE = 12;

function App() {
  // Breed data state
  const [breeds, setBreeds] = useState([]);
  const [breedsLoading, setBreedsLoading] = useState(true);
  const [breedsError, setBreedsError] = useState(null);

  // Image data state
  const [images, setImages] = useState([]);
  const [imagesLoading, setImagesLoading] = useState(false);
  const [imagesError, setImagesError] = useState(null);

  // Filter and pagination state
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedBreed, setSelectedBreed] = useState("");
  const [currentPage, setCurrentPage] = useState(0);
  const [hasMore, setHasMore] = useState(true);

  // Favorites (persisted to localStorage)
  const [favorites, setFavorites] = useLocalStorage("favorites", []);

  // Modal state
  const [selectedImage, setSelectedImage] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // API headers
  const getHeaders = () => ({
    "x-api-key": import.meta.env.VITE_CAT_API_KEY || "",
  });

  // Fetch breeds on mount
  useEffect(() => {
    const fetchBreeds = async () => {
      setBreedsLoading(true);
      setBreedsError(null);

      try {
        const response = await fetch(`${API_BASE_URL}/breeds`, {
          headers: getHeaders(),
        });

        if (!response.ok) {
          throw new Error(`Failed to fetch breeds: ${response.status}`);
        }

        const data = await response.json();
        setBreeds(data);
      } catch (error) {
        console.error("Error fetching breeds:", error);
        setBreedsError("Failed to load breeds. Please refresh the page.");
      } finally {
        setBreedsLoading(false);
      }
    };

    fetchBreeds();
  }, []);

  // Fetch images when breed or page changes
  const fetchImages = useCallback(async (breedId, page, append = false) => {
    setImagesLoading(true);
    setImagesError(null);

    try {
      let url = `${API_BASE_URL}/images/search?limit=${IMAGES_PER_PAGE}&page=${page}&has_breeds=1`;

      if (breedId) {
        url += `&breed_ids=${breedId}`;
      }

      const response = await fetch(url, {
        headers: getHeaders(),
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch images: ${response.status}`);
      }

      const data = await response.json();

      // Check if there are more results
      setHasMore(data.length === IMAGES_PER_PAGE);

      if (append) {
        setImages((prev) => [...prev, ...data]);
      } else {
        setImages(data);
      }
    } catch (error) {
      console.error("Error fetching images:", error);
      setImagesError("Failed to load cat images. Please try again.");
    } finally {
      setImagesLoading(false);
    }
  }, []);

  // Fetch images on mount and when breed changes
  useEffect(() => {
    setCurrentPage(0);
    fetchImages(selectedBreed, 0, false);
  }, [selectedBreed, fetchImages]);

  // Filter breeds based on search term
  const filteredBreeds = breeds.filter((breed) =>
    breed.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Handle search change
  const handleSearchChange = (term) => {
    setSearchTerm(term);
    // Auto-select breed if exact match found
    const exactMatch = breeds.find(
      (breed) => breed.name.toLowerCase() === term.toLowerCase()
    );
    if (exactMatch) {
      setSelectedBreed(exactMatch.id);
    }
  };

  // Handle breed selection
  const handleBreedChange = (breedId) => {
    setSelectedBreed(breedId);
    setSearchTerm("");
  };

  // Handle Load More
  const handleLoadMore = () => {
    const nextPage = currentPage + 1;
    setCurrentPage(nextPage);
    fetchImages(selectedBreed, nextPage, true);
  };

  // Handle pagination navigation
  const handleNextPage = () => {
    const nextPage = currentPage + 1;
    setCurrentPage(nextPage);
    fetchImages(selectedBreed, nextPage, false);
  };

  const handlePrevPage = () => {
    if (currentPage > 0) {
      const prevPage = currentPage - 1;
      setCurrentPage(prevPage);
      fetchImages(selectedBreed, prevPage, false);
    }
  };

  // Handle favorite toggle
  const handleToggleFavorite = (image) => {
    setFavorites((prev) => {
      const isFavorite = prev.some((fav) => fav.id === image.id);
      if (isFavorite) {
        return prev.filter((fav) => fav.id !== image.id);
      } else {
        return [...prev, { id: image.id, url: image.url, breeds: image.breeds }];
      }
    });
  };

  // Handle remove favorite
  const handleRemoveFavorite = (image) => {
    setFavorites((prev) => prev.filter((fav) => fav.id !== image.id));
  };

  // Handle image click (open modal)
  const handleImageClick = (image) => {
    setSelectedImage(image);
    setIsModalOpen(true);
  };

  // Handle modal close
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedImage(null);
  };

  // Retry fetching images
  const handleRetry = () => {
    fetchImages(selectedBreed, currentPage, false);
  };

  return (
    <div className="app">
      <Banner />

      <main className="main-content">
        <FavoritesBar
          favorites={favorites}
          onRemoveFavorite={handleRemoveFavorite}
          onImageClick={handleImageClick}
        />

        <section className="filters-section">
          <SearchBar
            searchTerm={searchTerm}
            onSearchChange={handleSearchChange}
          />
          <BreedSelect
            breeds={filteredBreeds}
            selectedBreed={selectedBreed}
            onBreedChange={handleBreedChange}
            loading={breedsLoading}
          />
        </section>

        {breedsError && (
          <div className="error-banner">
            <p>{breedsError}</p>
            <button onClick={() => window.location.reload()}>
              Reload Page
            </button>
          </div>
        )}

        <ImageGrid
          images={images}
          favorites={favorites}
          onToggleFavorite={handleToggleFavorite}
          onImageClick={handleImageClick}
          loading={imagesLoading && images.length === 0}
          error={imagesError}
        />

        {imagesError && (
          <div className="error-actions">
            <button onClick={handleRetry} className="retry-btn">
              Try Again
            </button>
          </div>
        )}

        {images.length > 0 && !imagesError && (
          <Pagination
            currentPage={currentPage}
            hasMore={hasMore}
            onLoadMore={handleLoadMore}
            onNextPage={handleNextPage}
            onPrevPage={handlePrevPage}
            loading={imagesLoading}
            mode="loadMore"
          />
        )}
      </main>

      <DetailsModal
        image={selectedImage}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        isFavorite={selectedImage ? favorites.some((fav) => fav.id === selectedImage.id) : false}
        onToggleFavorite={handleToggleFavorite}
      />

      <footer className="app-footer">
        <p>
          Powered by{" "}
          <a
            href="https://thecatapi.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            The Cat API
          </a>
        </p>
      </footer>
    </div>
  );
}

export default App;
