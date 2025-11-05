import { FC, useEffect, useState } from "react";
import style from "./MovieDesc.module.scss";
import { MovieDescProps } from "./MovieDesc.props.ts";
import { RaitingMovie } from "@components/RaitingMovie/RaitingMovie.tsx";
import { formatRunTime } from "@utils/formatRunTime.ts";
import { Button } from "@components/Button/Button.tsx";
import RefreshIcon from "@public/svg/RefreshIcon.svg?react";
import HeartIcon from "@public/svg/HeartIcon.svg?react";
import HeartIconFull from "@public/svg/HeartIconFull.svg?react";
import { useAppDispatch, useAppSelector } from "@app/redux/hooks.ts";
import {
  addToFavorites,
  removeFavorite,
  selectUser,
} from "@features/user/userSlice.ts";
import { useNavigate } from "react-router-dom";
import { openModal } from "@features/modal/modalSlice.ts";

export const MovieDesc: FC<MovieDescProps> = ({
  movie,
  isRandomMovie = true,
  refetch,
}) => {
  const navigate = useNavigate();
  const user = useAppSelector(selectUser);
  const dispatch = useAppDispatch();
  const [isAddTofavorite, setIsAddTofavorite] = useState(false);

  const checkAddToFavorite = () => {
    if (user.data) {
      user.data.favorites.forEach((id) => {
        if (id === movie.id.toString()) {
          setIsAddTofavorite(true);
        } else {
          setIsAddTofavorite(false);
        }
      });
    }
  };

  useEffect(() => {
    checkAddToFavorite();
  }, [user.data?.favorites.length, movie]);

  const handleAddToFavorites = () => {
    console.log(user.data?.favorites.length);
    !user.data
      ? dispatch(openModal({ typeModal: "auth" }))
      : isAddTofavorite
      ? dispatch(removeFavorite({ id: movie.id.toString() }))
      : dispatch(addToFavorites({ id: movie.id.toString() }));
  };

  return (
    <section className={style.movieDesc}>
      <div className={`${style.movieDesc__container} container`}>
        <div className={style.movieDesc__left}>
          <div className={style.movieDesc__raitingGroupe}>
            <RaitingMovie variant="large" raiting={movie.tmdbRating} />
            <span>{movie.releaseDate.slice(0, 4)}</span>
            <span>{movie.genres[0]}</span>
            <span>{formatRunTime(movie.runtime)}</span>
          </div>
          <h2 className={style.movieDesc__title}>{movie.title}</h2>
          <p className={style.movieDesc__desc}>{movie.plot}</p>
          <div className={style.movieDesc__buttonGroupe}>
            <Button
              variant="primary"
              onClick={() => {
                console.log(movie.trailerYouTubeId);
                dispatch(
                  openModal({
                    typeModal: "trailer",
                    url: movie.trailerYouTubeId,
                  })
                );
              }}
            >
              Трейлер
            </Button>
            {isRandomMovie && (
              <Button
                variant="secondary"
                onClick={() => navigate(`/movie/${movie.id}`)}
              >
                О фильие
              </Button>
            )}
            {isRandomMovie && (
              <Button
                variant="svg"
                onClick={() => {
                  refetch && refetch();
                }}
              >
                <RefreshIcon />
              </Button>
            )}
            <Button
              variant="svg"
              onClick={() => {
                handleAddToFavorites();
              }}
            >
              {isAddTofavorite ? <HeartIconFull /> : <HeartIcon />}
            </Button>
          </div>
        </div>
        <div className={style.movieDesc__right}>
          <img src={movie.backdropUrl} alt="Poster" />
        </div>
      </div>
    </section>
  );
};
