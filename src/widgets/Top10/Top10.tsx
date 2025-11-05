import { FC, ReactElement } from "react";
import style from "./Top10.module.scss";
import { Top10Props } from "./Top10.props.ts";
import { useQuery } from "@tanstack/react-query";
import { fetchTop10 } from "@app/api/movies.ts";
import { queryClient } from "@app/api/queryClient.ts";
import { Loader } from "@components/Loader/Loader.tsx";
import { Movie } from "@app/models/movie.ts";
import { Link } from "react-router-dom";

export const Top10: FC<Top10Props> = () => {
  const { data, status, error } = useQuery(
    {
      queryKey: ["movie", "top10"],
      queryFn: () => fetchTop10(),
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
        <ul className={style.top10__list}>
          {data.map((movie: Movie, index: number) => (
            <li key={index} className={style.top10__item}>
              <Link to={`/movie/${movie.id}`}>
                <img src={movie.posterUrl} alt={"Poster"} />
              </Link>
              <span>{index + 1}</span>
            </li>
          ))}
        </ul>
      );
  }

  return (
    <section className={style.top10}>
      <div className="container">
        <h2 className={style.top10__title}>Топ 10 фильмов</h2>
        {content}
      </div>
    </section>
  );
};
