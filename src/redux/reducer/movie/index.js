import { actionTypes } from "../../action/actionTypes";

const initialState = {
  movies: [],
  movie: {},
};

export const movieReducer = (state = initialState, { type, payload }) => {
  switch (type) {
    case actionTypes.FETCH_ALL_MOVIES:
      return {
        ...initialState,
        movies: payload,
      };
    case actionTypes.SELECT_SINGLE_MOVIE:
      return {
        ...initialState,
        movie: payload,
      };
    default:
      return state;
  }
};
