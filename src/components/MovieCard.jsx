import React from "react";
import { Card } from "flowbite-react";
import { Link } from "react-router-dom";
import { FaStar } from "react-icons/fa";

const MovieCard = ({ movieData }) => {
  return (
    <Link to={`movie-details/${movieData.id}`} className="group block">
      <Card className="w-full h-full overflow-hidden p-0 border-gray-200 bg-gradient-to-br from-white to-slate-50 dark:border-slate-800 dark:bg-linear-to-br dark:from-slate-600 dark:to-indigo-900 transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-lg dark:group-hover:shadow-indigo-950/40">
        <div className="h-48 xs:h-56 sm:h-64 w-full overflow-hidden bg-slate-200 dark:bg-slate-800">
          <img
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            src={`https://image.tmdb.org/t/p/w500/${movieData.poster_path}`}
            alt={`${movieData.title} Poster`}
            loading="lazy"
          />
        </div>

        <div className="p-3.5 space-y-2">
          <h5 className="text-lg sm:text-base  font-bebas tracking-wider text-slate-800 dark:text-white line-clamp-1">
            {movieData.title}
          </h5>

          <div className="flex items-center justify-between text-[11px] sm:text-xs font-medium text-slate-500 dark:text-slate-300">
            <span className="font-semibold text-amber-600 dark:text-amber-400 flex items-center gap-0.5">
              <FaStar /> {movieData.vote_average?.toFixed(1) || "N/A"}
            </span>
            <span className="bg-slate-100 dark:bg-slate-800/60 px-1.5 py-0.5 rounded text-slate-600 dark:text-slate-400">
              {movieData.release_date
                ? movieData.release_date.split("-")[0]
                : "N/A"}
            </span>
          </div>
        </div>
      </Card>
    </Link>
  );
};

export default MovieCard;
