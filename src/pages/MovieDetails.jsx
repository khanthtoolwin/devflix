import React from "react";
import { IoMdArrowRoundBack } from "react-icons/io";
import { Button, Spinner } from "flowbite-react";
import { Link } from "react-router-dom";
import { useParams } from "react-router-dom";
import { api, api_key } from "../api";
import { useDispatch, useSelector } from "react-redux";
import { removeSelectedMovie, selectMovie } from "../redux/action/movies";
import DetailsPoster from "../components/DetailsPage/DetailsPoster";
import TitleAndTaglineCard from "../components/DetailsPage/TitleAndTaglineCard";
import InsightsAndAnalyticsCard from "../components/DetailsPage/InsightsAndAnalyticsCard";
import CompaniesAndCountries from "../components/DetailsPage/CompaniesAndCountries";

const MovieDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();

  const getMovieDetails = async () => {
    const res = await api.get(
      `https://api.themoviedb.org/3/movie/${id}?api_key=${api_key}`,
    );
    dispatch(selectMovie(res.data));
  };

  React.useEffect(() => {
    if (id) {
      getMovieDetails();
    }
    return () => dispatch(removeSelectedMovie({}));
  }, []);

  const movie = useSelector((state) => state.data.movie);

  return (
    <>
      <Link to="/">
        <div className="mb-6">
          <Button
            color="gray"
            size="sm"
            className="inline-flex items-center gap-2 border border-gray-200 dark:border-slate-800"
          >
            <IoMdArrowRoundBack className="text-base mr-1" />
            Back to Movies
          </Button>
        </div>
      </Link>
      {JSON.stringify(movie) === "{}" ? (
        <div className=" flex flex-col gap-1 h-[55vh]">
          <Spinner
            aria-label="Large spinner example"
            size="xl"
            className="mx-auto w-full mt-20"
          />
          <p className="font-brand text-white text-xl text-center">Loading</p>
        </div>
      ) : (
        <div className=" grid grid-cols-1 lg:grid-cols-[360px_1fr] gap-6 items-start">
          <DetailsPoster
            poster_path={movie.poster_path}
            runtime={movie.runtime}
            release_date={movie.release_date}
            hasAdultContent={movie.adult}
          />

          <div className="space-y-6 w-full">
            <TitleAndTaglineCard
              title={movie.title}
              homepage={movie.homepage}
              tagline={movie.tagline}
              overview={movie.overview}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <InsightsAndAnalyticsCard
                avg_rating={movie.vote_average}
                votes={movie.vote_count}
                budget={movie.budget}
                revenue={movie.revenue}
                genre={movie.genres}
                status={movie.status}
              />

              <CompaniesAndCountries
                prodCompanies={movie.production_companies}
                prodCountries={movie.production_countries}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default MovieDetails;
