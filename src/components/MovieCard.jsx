import { Link } from "react-router";
import "../components/MovieCard.css";

export default function MovieCard({ movieObj }) {
  return (
    <div className="col">
      <div className="card movie h-100">
        <Link to={`/movies/${movieObj.id}`}>
          <img
            src={"https://image.tmdb.org/t/p/w300" + movieObj.poster_path}
            alt={movieObj.title}
            className="movie-poster"
          />
        </Link>
        <div className="card-body">
          <h2 className="h6 card-title">{movieObj.title}</h2>
        </div>
      </div>
    </div>
  );
}
