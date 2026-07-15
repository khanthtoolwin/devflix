import { combineReducers } from "redux";
import { movieReducer } from "./movie";

export const reducers = combineReducers({
  data: movieReducer,
});
