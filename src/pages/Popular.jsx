// import { useSearchParams, Link } from "react-router-dom";
// import Pagination from "../components/Pagination";
// import "./Popular.css";
// import { useEffect, useState } from "react";

// const apiUrl = "https://api.themoviedb.org/3";
// const api_key = "0bf31ad43f45f863bef3f52ad6b3052a";
// const language = "tr-TR";

// export default function Popular() {
//   const [movies, setMovies] = useState([]);
//   const [totalPages, setTotalPages] = useState(1);
//   const [searchParams] = useSearchParams();

//   const page = Number(searchParams.get("page")) || 1;

//   useEffect(() => {
//     async function fetchPopular() {
//       try {
//         const response = await fetch(
//           `${apiUrl}/movie/popular?api_key=${api_key}&language=${language}&page=${page}`,
//         );
//         const data = await response.json();
//         setMovies(data.results || []);
//         setTotalPages(data.total_pages || 1);
//       } catch (error) {
//         console.error("Popular filmler yüklenirken hata:", error);
//       }
//     }
//     fetchPopular();
//   }, [page]);

//   return (
//     <div className="popular-section">
//       <h2 className="popular-title">🔥 Popüler Filmler</h2>
//       <div className="popular-grid">
//         {movies.map((movie) => (
//           <div className="popular-card" key={movie.id}>
//             <img
//               src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
//               alt={movie.title}
//               className="popular-poster"
//             />
//             <div className="popular-overlay">
//               <h5>{movie.title}</h5>
//               <span className="rating">⭐ {movie.vote_average.toFixed(1)}</span>
//               <div className="overlay-buttons">
//                 <button className="btn-trailer">▶ Trailer</button>
//                 <Link to={`/movies/${movie.id}`} className="btn-details">
//                   ℹ Detallar
//                 </Link>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>

//       {movies.length > 0 && totalPages > 1 && (
//         <Pagination page={page} totalPages={totalPages} query="popular" />
//       )}
//     </div>
//   );
// }
import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import Pagination from "../components/Pagination";
import "./Popular.css";

const apiUrl = "https://api.themoviedb.org/3";
const api_key = "0bf31ad43f45f863bef3f52ad6b3052a";
const language = "tr-TR";

export default function Popular() {
  const [movies, setMovies] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [searchParams] = useSearchParams();

  const page = Number(searchParams.get("page")) || 1;

  useEffect(() => {
    async function fetchPopular() {
      try {
        const response = await fetch(
          `${apiUrl}/movie/popular?api_key=${api_key}&language=${language}&page=${page}`,
        );
        const data = await response.json();
        setMovies(data.results || []);
        setTotalPages(data.total_pages || 1);
      } catch (error) {
        console.error("Popular filmler yüklenirken hata:", error);
      }
    }
    fetchPopular();
  }, [page]);

  // ✅ Trailer linkini gətirən funksiya
  async function getTrailer(id) {
    try {
      const response = await fetch(
        `${apiUrl}/movie/${id}/videos?api_key=${api_key}&language=${language}`,
      );
      const data = await response.json();
      const trailer = data.results.find(
        (vid) => vid.type === "Trailer" && vid.site === "YouTube",
      );
      if (trailer) {
        window.open(`https://www.youtube.com/watch?v=${trailer.key}`, "_blank");
      } else {
        alert("Trailer tapılmadı!");
      }
    } catch (error) {
      console.error("Trailer yüklenirken hata:", error);
    }
  }

  return (
    <div className="popular-section">
      <h2 className="popular-title">🔥 Popüler Filmler</h2>
      <div className="popular-grid">
        {movies.map((movie) => (
          <div className="popular-card" key={movie.id}>
            <img
              src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
              alt={movie.title}
              className="popular-poster"
            />
            <div className="popular-overlay">
              <h5>{movie.title}</h5>
              <span className="rating">⭐ {movie.vote_average.toFixed(1)}</span>
              <div className="overlay-buttons">
                <button
                  className="btn-trailer"
                  onClick={() => getTrailer(movie.id)}
                >
                  ▶ Trailer
                </button>
                <Link to={`/movies/${movie.id}`} className="btn-details">
                  ℹ Detallar
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {movies.length > 0 && totalPages > 1 && (
        <Pagination page={page} totalPages={totalPages} query="popular" />
      )}
    </div>
  );
}
