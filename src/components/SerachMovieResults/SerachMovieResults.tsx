import { FC } from "react";
import style from "./SerachMovieResults.module.scss";
import { SerachMovieResultsProps } from "./SerachMovieResults.props.ts";
import { RaitingMovie } from "@components/RaitingMovie/RaitingMovie.tsx";
import { formatRunTime } from "@utils/formatRunTime";
import { Link } from "react-router-dom";

export const SerachMovieResults: FC<SerachMovieResultsProps> = ({
  movies,
  handleCleanSearchInput,
}) => {
  return (
    <div className={style.container}>
      {movies.length ? (
        <ul className={style.list}>
          {movies.map((movie) => (
            <li key={movie.id}>
              <Link
                to={`/movie/${movie.id}`}
                className={style.item}
                onClick={() => handleCleanSearchInput()}
              >
                <div className={style.item__left}>
                  <img src={movie.posterUrl} alt="Poster" />
                </div>
                <div className={style.item__right}>
                  <div className={style.item__right__desc}>
                    <RaitingMovie raiting={movie.tmdbRating} variant="small" />
                    <span>{movie.releaseDate.slice(0, 4)}</span>
                    {movie.genres.map((genre, index) => (
                      <span key={index}>{genre}</span>
                    ))}
                    <span>{formatRunTime(movie.runtime)}</span>
                  </div>
                  <h3 className={style.item__right__title}>{movie.title}</h3>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <span className={style.emptyQuery}>
          По вашему запросу ничего не найденно
        </span>
      )}
    </div>
  );
};
