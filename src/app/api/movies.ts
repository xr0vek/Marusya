import { GenresSchema, MovieSchema, MoviesSchema } from "@app/models/movie";
import { api } from "./axiosConfig";

export const fetchRandomMovie = () => {
  return api.get("/movie/random").then((response) => {
    // try {
    //   MovieSchema.parse(response.data);
    // } catch (error) {
    //   console.error(error);
    // }
    return response.data;
  });
};

export const fetchMovie = (param: string) => {
  return api.get(`movie/${param}`).then((response) => {
    // try {
    //   MoviesSchema.parse(response.data);
    // } catch (error) {
    //   console.error(error);
    // }

    return response.data;
  });
};

export const fetchTop10 = () => {
  return api.get("movie/top10").then((response) => {
    // try {
    //   MoviesSchema.parse(response.data);
    // } catch (error) {
    //   console.log(error);
    // }
    return response.data;
  });
};

export const fetchGenresList = () => {
  return api.get("/movie/genres").then((response) => {
    try {
      GenresSchema.parse(response.data);
    } catch (error) {
      console.log(error);
    }
    return response.data;
  });
};
