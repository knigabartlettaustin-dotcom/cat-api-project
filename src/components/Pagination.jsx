/**
 * Pagination component - "Load More" or "Next/Previous" navigation
 * @param {Object} props
 * @param {number} props.currentPage - Current page number
 * @param {boolean} props.hasMore - Whether there are more results to load
 * @param {function} props.onLoadMore - Handler for "Load More" button
 * @param {function} props.onNextPage - Handler for "Next" button
 * @param {function} props.onPrevPage - Handler for "Previous" button
 * @param {boolean} props.loading - Whether data is loading
 * @param {string} props.mode - Pagination mode: "loadMore" or "pages"
 */
function Pagination({
  currentPage,
  hasMore,
  onLoadMore,
  onNextPage,
  onPrevPage,
  loading,
  mode = "loadMore"
}) {
  if (mode === "loadMore") {
    return (
      <div className="pagination pagination--load-more">
        {hasMore && (
          <button
            type="button"
            className="pagination-btn pagination-btn--load-more"
            onClick={onLoadMore}
            disabled={loading}
            aria-label="Load more cats"
          >
            {loading ? "Loading..." : "Load More Cats"}
          </button>
        )}
      </div>
    );
  }

  return (
    <nav className="pagination" aria-label="Cat images pagination">
      <button
        type="button"
        className="pagination-btn"
        onClick={onPrevPage}
        disabled={currentPage === 0 || loading}
        aria-label="Previous page"
      >
        Previous
      </button>

      <span className="pagination-info" aria-live="polite">
        Page {currentPage + 1}
      </span>

      <button
        type="button"
        className="pagination-btn"
        onClick={onNextPage}
        disabled={!hasMore || loading}
        aria-label="Next page"
      >
        Next
      </button>
    </nav>
  );
}

export default Pagination;
