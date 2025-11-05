import { FC, ReactElement } from "react";
import "./MainPage.module.scss";
import { MainPageProps } from "./MainPage.props.ts";
import { MovieDesc } from "@widgets/MovieDesc/MovieDesc.tsx";
import { useQuery } from "@tanstack/react-query";
import { fetchRandomMovie } from "@app/api/movies.ts";
import { queryClient } from "@app/api/queryClient.ts";
import { Loader } from "../../components/Loader/Loader";
import { Top10 } from "@widgets/Top10/Top10.tsx";

export const MainPage: FC<MainPageProps> = () => {
  const { data, status, error, refetch } = useQuery(
    {
      queryKey: ["movie", "random"],
      queryFn: () => fetchRandomMovie(),
    },
    queryClient
  );

  let movieDesc: ReactElement = <></>;

  switch (status) {
    case "error":
      movieDesc = <p>{error.message}</p>;
      break;
    case "pending":
      movieDesc = <Loader />;
      break;
    case "success":
      movieDesc = <MovieDesc movie={data} refetch={refetch} />;
      break;
  }

  return (
    <>
      {movieDesc}
      {<Top10 />}
    </>
  );
};
