import React from "react";
import MovieCard from "./MovieCard";
import { useSelector } from "react-redux";

const MovieList = () => {
  const movies = useSelector((state) => state.data.movies);
  console.log(movies);

  return (
    <div className="container mx-auto grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 px-5 my-8">
      {movies.length ? (
        movies.map((movie) => <MovieCard key={movie.id} movieData={movie} />)
      ) : (
        <div className="col-span-full text-center py-12 text-slate-500 dark:text-slate-400 font-medium font-brand text-2xl h-[55vh]">
          No Movies Found
        </div>
      )}
    </div>
  );
};

export default MovieList;
