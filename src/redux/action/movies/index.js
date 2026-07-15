import { actionTypes } from "../actionTypes";

export const fetchMovies = (movies) => {
  return {
    type: actionTypes.FETCH_ALL_MOVIES,
    payload: movies,
  };
};
export const selectMovie = (movie) => {
  return {
    type: actionTypes.SELECT_SINGLE_MOVIE,
    payload: movie,
  };
};

export const removeSelectedMovie = (movie) => {
  return {
    type: actionTypes.REMOVE_SELECTED_MOVIE,
    payload: movie,
  };
};
