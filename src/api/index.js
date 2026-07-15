import axios from "axios";

export const api_key = "87965f35bff20960d68dafbb4e994255";

export const api = axios.create({
  baseURL: "https://api.themoviedb.org/3",
});
