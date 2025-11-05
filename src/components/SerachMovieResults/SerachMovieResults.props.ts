import { Movie } from "@app/models/movie";

export interface SerachMovieResultsProps {
  movies: Movie[];
  handleCleanSearchInput: () => void;
}
