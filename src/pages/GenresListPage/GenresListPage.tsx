import { FC, ReactElement } from "react";
import style from "./GenresListPage.module.scss";
import { GenresListPageProps } from "./GenresListPage.props.ts";
import { useQuery } from "@tanstack/react-query";
import { fetchGenresList } from "@app/api/movies.ts";
import { Link } from "react-router-dom";
import { Loader } from "@components/Loader/Loader.tsx";

export const GenresListPage: FC<GenresListPageProps> = () => {
  const { data, status, error } = useQuery({
    queryKey: ["henres"],
    queryFn: () => fetchGenresList(),
  });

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
        <ul className={style.genres__list}>
          {data.map((genre: string, index: number) => (
            <li className={style.genres__item} key={index}>
              <Link to={`/genres/${genre}`}>
                <img src={`src/public/img/${genre}.png`} alt={genre} />
                <span>{genre}</span>
              </Link>
            </li>
          ))}
        </ul>
      );
  }

  return (
    <section className={style.genres}>
      <div className="container">
        <h2 className={style.genres__title}>Жанры фильмов</h2>
        {content}
      </div>
    </section>
  );
};
