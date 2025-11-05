import { api } from "./axiosConfig";

export const fetchFavorites = () => {
  return api
    .get("favorites", { withCredentials: true })
    .then((response) => response.data);
};
