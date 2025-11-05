import { FC, ReactElement } from "react";
import style from "./GenrePage.module.scss";
import { GenrePageProps } from "./GenrePage.props.ts";
import { Link, useParams } from "react-router-dom";
import ArrowIcon from "@public/svg/ArrowIcon.svg?react";
import { useInfiniteQuery } from "@tanstack/react-query";
import { fetchMovie } from "@app/api/movies.ts";
import { Button } from "@components/Button/Button.tsx";
import { queryClient } from "@app/api/queryClient.ts";
import { Loader } from "@components/Loader/Loader.tsx";
import { Movie } from "@app/models/movie.ts";

export const GenrePage: FC<GenrePageProps> = () => {
  const { id } = useParams();

  const { data, status, error, fetchNextPage, hasNextPage } = useInfiniteQuery(
    {
      queryFn: ({ pageParam }) =>
        fetchMovie(`?genre=${id}&count=10&page=${pageParam}`),
      queryKey: ["movie", "pagination"],
      initialPageParam: 1,
      getNextPageParam: (_, allPages, lastPage) => {
        if (allPages[allPages.length - 1].length < 10) {
          return undefined;
        }
        return lastPage + 1;
      },
    },
    queryClient
  );

  let content: ReactElement = <></>;

  switch (status) {
    case "error":
      content = <p>{error.message}</p>;
      break;
    case "pending":
      content = <Loader />;
      break;
    case "success":
      content = (
        <ul>
          {data.pages.map((page) =>
            page.map((movie: Movie, index: number) => (
              <li key={index}>
                <Link to={`/movie/${movie.id}`}>
                  <img src={movie.posterUrl} alt={movie.title} />
                </Link>
              </li>
            ))
          )}
        </ul>
      );
  }

  return (
    <section className={style.genre}>
      <div className="container">
        <div className={style.genre__header}>
          <Link to={`/genres`}>
            <ArrowIcon />
          </Link>
          <h2>{id}</h2>
        </div>
        {content}
        <div className={style.genre__btnWrapper}>
          {hasNextPage && (
            <Button variant="primary" onClick={() => fetchNextPage()}>
              Показать еще
            </Button>
          )}
        </div>
      </div>
    </section>
  );
};
