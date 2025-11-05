import { Movie } from "@app/models/movie";

export interface MovieDescProps {
  movie: Movie;
  isRandomMovie?: boolean;
  refetch?: () => void;
}
