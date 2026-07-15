import React from "react";
import MovieList from "../components/MovieList";
import { api, api_key } from "../api";

import { useDispatch } from "react-redux";
import { fetchMovies } from "../redux/action/movies/index";
import SearchBar from "../components/SearchBar";
const Home = () => {
  const dispatch = useDispatch();
  const getMovies = async () => {
    const res = await api.get(`/movie/now_playing?api_key=${api_key}`);
    dispatch(fetchMovies(res.data.results));
  };
  React.useEffect(() => {
    getMovies();
  }, []);

  return (
    <div>
      <SearchBar />
      <MovieList />
    </div>
  );
};

export default Home;
