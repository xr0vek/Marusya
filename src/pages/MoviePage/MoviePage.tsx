import { FC, ReactElement, useEffect } from "react";
import "./MoviePage.module.scss";
import { MoviePageProps } from "./MoviePage.props.ts";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { fetchMovie } from "@app/api/movies.ts";
import { queryClient } from "@app/api/queryClient.ts";
import { MovieDesc } from "@widgets/MovieDesc/MovieDesc.tsx";
import { Loader } from "@components/Loader/Loader.tsx";
import { MovieInfo } from "@widgets/MovieInfo/MovieInfo.tsx";

export const MoviePage: FC<MoviePageProps> = () => {
  const { id } = useParams();

  let content: ReactElement = <></>;

  if (id) {
    const { data, status, error, refetch } = useQuery(
      {
        queryKey: ["movie", "id"],
        queryFn: () => fetchMovie(id),
      },
      queryClient
    );

    useEffect(() => {
      refetch();
    }, [id]);

    switch (status) {
      case "error":
        content = <p>{error.message}</p>;
        break;
      case "pending":
        content = <Loader />;
        break;
      case "success":
        content = (
          <>
            <MovieDesc movie={data} isRandomMovie={false} />
            <MovieInfo movie={data} />
          </>
        );
    }
  } else {
    content = <p>Такого фильиа не существует</p>;
  }

  return <h2>{content}</h2>;
};
