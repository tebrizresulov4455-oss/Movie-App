import React, { useEffect, useState } from "react";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";
import MovieList from "../components/Movie-list";
import { useSearchParams } from "react-router";
const apiUrl = "https://api.themoviedb.org/3";
const api_key = "0bf31ad43f45f863bef3f52ad6b3052a";
const language = "tr-TR";
const SearchResults = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();
  const [totalPages, setTotalPages] = useState(0);

  const query = searchParams.get("q");
  const page = searchParams.get("page") || 1;

  useEffect(() => {
    async function getMovies() {
      try {
        setLoading(true);
        const response = await fetch(
          `${apiUrl}/search/movie?api_key=${api_key}&query=${query}&page=${page}&language=${language}`,
        );
        if (!response.ok) {
          throw new Error("Hata oluştu");
        }
        const data = await response.json();
        if (data.results) {
          setMovies(data.results);
          setTotalPages(data.total_pages);
        }
        setError("");
      } catch (error) {
        setError(error.message);
      }
      setLoading(false);
    }
    getMovies();
  }, [searchParams]);

  if (loading) return <Loading />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <>
      <MovieList movies={movies} title={`"${query}" için arama sonuçları`} />
    </>
  );
};

export default SearchResults;
