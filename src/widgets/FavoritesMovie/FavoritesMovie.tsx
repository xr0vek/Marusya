import { FC, ReactElement, useEffect } from "react";
import style from "./FavoritesMovie.module.scss";
import { FavoritesMovieProps } from "./FavoritesMovie.props.ts";
import { useAppDispatch, useAppSelector } from "@app/redux/hooks.ts";
import { useQuery } from "@tanstack/react-query";
import { fetchFavorites } from "@app/api/user.ts";
import { queryClient } from "@app/api/queryClient.ts";
import { Movie } from "@app/models/movie.ts";
import { Loader } from "@components/Loader/Loader.tsx";
import CloseIcon from "@public/svg/CloseModalIcon.svg?react";
import { removeFavorite, selectUser } from "@features/user/userSlice.ts";

export const FavoritesMovie: FC<FavoritesMovieProps> = () => {
  const dispatch = useAppDispatch();
  const user = useAppSelector(selectUser);

  const { data, status, error, refetch } = useQuery(
    {
      queryKey: ["movie", "favorites"],
      queryFn: () => fetchFavorites(),
    },
    queryClient
  );

  useEffect(() => {
    if (user.data) {
      refetch();
    }
  }, [user.data?.favorites]);

  let content: ReactElement = <></>;

  switch (status) {
    case "error":
      content = <p>{error.message}</p>;
      break;
    case "pending":
      content = <Loader />;
      break;
    case "success":
      console.log(data);
      content = (
        <ul className={style.favorites__list}>
          {data.map((movie: Movie) => (
            <li className={style.favorites__item} key={movie.id}>
              <button
                className={style.favorites__icon}
                onClick={() => {
                  dispatch(removeFavorite({ id: movie.id.toString() }));
                }}
              >
                <CloseIcon />
              </button>
              <img src={movie.posterUrl} alt={movie.title} />
            </li>
          ))}
        </ul>
      );
  }

  return <div className={style.favorites}>{content}</div>;
};
