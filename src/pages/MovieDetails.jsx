import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";
import SimilarMovies from "./SimilarMovies";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "./MovieDetails.css";

const apiUrl = "https://api.themoviedb.org/3";
const api_key = "0bf31ad43f45f863bef3f52ad6b3052a";
const language = "tr-TR";

const MovieDetails = () => {
  const { id } = useParams();
  console.log(id);

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function getMovie() {
      try {
        const response = await fetch(
          `${apiUrl}/movie/${id}?api_key=${api_key}&language=${language}&append_to_response=credits`,
        );
        if (!response.ok) {
          throw new Error("Hata oluştu");
        }
        const data = await response.json();

        setMovie(data);
        setError("");
      } catch (error) {
        setError(error.message);
      }
      setLoading(false);
      window.scrollTo(0, 0);
    }
    getMovie();
  }, [id]);

  if (loading) return <Loading />;
  if (error) return <ErrorMessage message={error} />;
  return (
    <>
      <div
        className="text-white position-relative"
        style={{
          backgroundImage: `url(https://image.tmdb.org/t/p/original/${movie.backdrop_path})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          minHeight: "100vh",
        }}
      >
        <div className="img-overlay">
          <div className="container d-flex align-items-center justify-content-center min-vh-100">
            <div className="row">
              <div className="col-md-3 d-none d-lg-block">
                <img
                  src={`https://image.tmdb.org/t/p/original/${movie.poster_path}`}
                  alt={movie.title}
                  className="img-fluid rounded shadow img-thumbnail"
                />
              </div>
              <div className="col-md-9">
                <h1 className="display-4">{movie.title}</h1>
                <p>
                  {movie.release_date} <i className="bi bi-dot text-white"></i>
                  <span className="text-white">
                    {" "}
                    {/* {movie.genres.map((genre) => genre.name).join(", ")} */}
                    {movie.genres?.map((genre) => genre.name).join(", ")}
                  </span>
                  <i className="bi bi-dot text-white"></i>
                  <span className="text-white">{movie.runtime} dakika</span>
                </p>
                <p>
                  <span className="badge bg-warning">
                    {Math.round(movie.vote_average * 10) / 10}
                  </span>
                </p>
                {movie.overview && (
                  <p className="lead">
                    <strong>Açıklama: </strong>
                    {movie.overview}
                  </p>
                )}
                <div className="d-flex flex-column align-items-start justify-content-between flex-md-row">
                  <p className="d-flex flex-column text-center">
                    <span>Ülke</span>

                    <span>
                      {movie.production_countries?.[0]?.name || "Bilgi yoxdur"}
                    </span>
                  </p>
                  <p className="d-flex flex-column text-center">
                    <span>Yapımcı</span>

                    <span>
                      {movie.production_companies?.[0]?.name || "Bilgi yoxdur"}
                    </span>
                  </p>
                  <p className="d-flex flex-column text-center">
                    <span>Yönetmen</span>

                    <span>
                      {movie.credits?.crew?.[0]?.name || "Bilgi yoxdur"}
                    </span>
                  </p>
                  <p className="d-flex flex-column text-center">
                    <span>Senarist</span>

                    <span>
                      {movie.credits?.crew?.[1]?.name || "Bilgi yoxdur"}
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="container">
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={20}
          slidesPerView={2}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 3000 }}
          breakpoints={{
            576: { slidesPerView: 3 },
            768: { slidesPerView: 4 },
            992: { slidesPerView: 6 },
          }}
        >
          {/* {movie.credits.cast.slice(0, 12).map((actor) */}
          {movie.credits?.cast?.slice(0, 12).map((actor) => (
            <SwiperSlide key={actor.id}>
              <div className="actor-card text-center h-100">
                <img
                  src={
                    actor.profile_path
                      ? "https://image.tmdb.org/t/p/w300" + actor.profile_path
                      : "https://via.placeholder.com/300x400?text=No+Image"
                  }
                  alt={actor.name}
                  className="actor-img rounded shadow-lg"
                />
                <h6 className="fw-bold mt-2">{actor.name}</h6>
                <p className="text-muted small">{actor.character}</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      <SimilarMovies movieId={id} />
    </>
  );
};
export default MovieDetails;
