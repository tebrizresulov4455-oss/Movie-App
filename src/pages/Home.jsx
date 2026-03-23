import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "./Home.css";
import Footer from "../components/Footer";
import SearchForm from "../components/SearchForm";
import NewsSection from "../components/NewsSection";

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [genres, setGenres] = useState([]);

  useEffect(() => {
    // Popular filmləri gətir
    fetch(
      `https://api.themoviedb.org/3/movie/popular?api_key=0bf31ad43f45f863bef3f52ad6b3052a&language=tr-TR&page=1`,
    )
      .then((res) => res.json())
      .then((data) => {
        if (data && data.results) {
          setMovies(data.results.slice(0, 10)); // daha çox film gətiririk
        }
      })
      .catch((err) => console.error("Movie fetch error:", err));

    // Genre siyahısını gətir
    fetch(
      `https://api.themoviedb.org/3/genre/movie/list?api_key=0bf31ad43f45f863bef3f52ad6b3052a&language=tr-TR`,
    )
      .then((res) => res.json())
      .then((data) => {
        if (data && data.genres) {
          setGenres(data.genres);
        }
      })
      .catch((err) => console.error("Genre fetch error:", err));
  }, []);

  return (
    <>
      <section id="home" className="home-section">
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 5000 }}
          loop={movies.length > 6} // kifayət qədər film varsa loop açılır
        >
          {movies.map((movie) => (
            <SwiperSlide key={movie.id}>
              <div
                className="hero-slide d-flex align-items-center justify-content-center text-center text-white"
                style={{
                  backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(https://image.tmdb.org/t/p/original${movie.backdrop_path})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  minHeight: "100vh",
                }}
              >
                <div className="container">
                  <h1 className="display-3 fw-bold mb-3">{movie.title}</h1>
                  <p className="lead mb-4">{movie.overview}</p>

                  {/* Rating badge */}
                  <span className="badge bg-warning text-dark fs-6 me-2">
                    ⭐ {movie.vote_average.toFixed(1)}
                  </span>

                  {/* Genre tags */}
                  <div className="mt-2">
                    {movie.genre_ids.map((id) => {
                      const genre = genres.find((g) => g.id === id);
                      return (
                        <span key={id} className="badge bg-info text-dark me-1">
                          {genre ? genre.name : "Bilinməyən"}
                        </span>
                      );
                    })}
                  </div>

                  <a
                    href={`/movies/${movie.id}`}
                    className="btn btn-primary btn-lg shadow mt-3"
                  >
                    Detallara Bax
                  </a>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>
      <section className="my-2">
        <NewsSection />
      </section>
      <section>
        <Footer />
      </section>
    </>
  );
};

export default Home;
