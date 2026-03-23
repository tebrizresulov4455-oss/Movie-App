import { useSearchParams } from "react-router-dom";
import "./Pagination.css"; // ayrıca CSS faylı

export default function Pagination({ page, totalPages, query }) {
  const [searchParams, setSearchParams] = useSearchParams();

  const goToPage = (newPage) => {
    setSearchParams({ q: query, page: newPage.toString() });
  };

  return (
    <div className="pagination-container">
      <div className="pagination-card">
        <button
          className="pagination-btn"
          onClick={() => goToPage(Number(page) - 1)}
          disabled={page <= 1}
        >
          ⬅ Geri
        </button>
        <div className="pagination-info">
          <span className="page-number">
            Sayfa <strong>{page}</strong> / {totalPages}
          </span>
        </div>
        <button
          className="pagination-btn"
          onClick={() => goToPage(Number(page) + 1)}
          disabled={page >= totalPages}
        >
          İleri ➡
        </button>
      </div>
    </div>
  );
}
