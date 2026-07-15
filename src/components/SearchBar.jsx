import React from "react";
import { TextInput, Button } from "flowbite-react";
import { HiSearch } from "react-icons/hi";
import { api, api_key } from "../api";
import { useDispatch } from "react-redux";
import { fetchMovies } from "../redux/action/movies";
const SearchBar = () => {
  const searchValue = React.useRef("");
  const dispatch = useDispatch();
  const handleSearch = async () => {
    const movieName = searchValue.current.value;
    const res = await api.get(
      `search/movie?query=${movieName}&api_key=${api_key}`,
    );
    dispatch(fetchMovies(res.data.results));
  };
  return (
    <div className="w-full max-w-xl mx-auto px-4 my-6 flex items-center gap-2">
      <div className="relative w-full">
        <TextInput
          id="base"
          type="text"
          placeholder="Search your favorite movies..."
          icon={HiSearch}
          required
          ref={searchValue}
          className="w-full [&_input]:bg-white [&_input]:border-gray-200 [&_input]:text-gray-900 focus:[&_input]:ring-indigo-500 focus:[&_input]:border-indigo-500 dark:[&_input]:bg-slate-900 dark:[&_input]:border-slate-800 dark:[&_input]:text-white dark:focus:[&_input]:ring-indigo-600"
        />
      </div>
      <Button
        onClick={handleSearch}
        className="bg-indigo-600 hover:bg-indigo-700 text-white dark:bg-linear-to-br dark:from-indigo-700 dark:to-purple-900 border-none px-2 tracking-wide shadow-sm"
      >
        Search
      </Button>
    </div>
  );
};

export default SearchBar;
