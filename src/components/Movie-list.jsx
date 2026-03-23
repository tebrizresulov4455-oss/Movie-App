import Movie from "./MovieCard";
import { Swiper, SwiperSlide } from "swiper/react";
import {
  Navigation,
  Pagination as SwiperPagination,
  Autoplay,
} from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "../components/Movie-list.css";
import Footer from "./Footer";
import NewsSection from "./NewsSection";
import Pagination from "../components/Pagination";
import { useSearchParams } from "react-router-dom";

export default function MovieList({ movies, title, totalPages }) {
  const [searchParams] = useSearchParams();
  const page = Number(searchParams.get("page")) || 1;
  const query = searchParams.get("q") || "";

  return (
    <>
      <div className="movie-section my-5">
        <div className="nebula"></div>
        <div className="sparkle" style={{ top: "20%", left: "30%" }}></div>
        <div className="sparkle" style={{ top: "50%", left: "70%" }}></div>
        <div className="sparkle" style={{ top: "80%", left: "40%" }}></div>

        <div className="card shadow-lg border-0 bg-dark text-white">
          <div className="card-header bg-gradient text-center">
            <h2 className="title h5 mb-0">🍿 {title}</h2>
          </div>
          <div className="card-body">
            {movies.length === 0 ? (
              <div>Film bulunamadı</div>
            ) : (
              <Swiper
                modules={[Navigation, SwiperPagination, Autoplay]}
                spaceBetween={20}
                slidesPerView={2}
                navigation
                pagination={{ clickable: true }}
                autoplay={{ delay: 4000 }}
                breakpoints={{
                  576: { slidesPerView: 3 },
                  768: { slidesPerView: 4 },
                  992: { slidesPerView: 6 },
                }}
              >
                {movies.map((m, index) => (
                  <SwiperSlide key={index}>
                    <Movie movieObj={m} />
                  </SwiperSlide>
                ))}
              </Swiper>
            )}
          </div>
        </div>
      </div>

      <section className="my-3">
        <NewsSection />
      </section>

      <section>
        <Pagination page={page} totalPages={totalPages} query={query} />
      </section>

      <section>
        <Footer />
      </section>
    </>
  );
}
