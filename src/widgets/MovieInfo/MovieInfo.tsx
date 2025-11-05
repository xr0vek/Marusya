import { FC } from "react";
import style from "./MovieInfo.module.scss";
import { MovieInfoProps } from "./MovieInfo.props.ts";

export const MovieInfo: FC<MovieInfoProps> = ({ movie }) => {
  const data = [
    {
      title: "Язык оригинала",
      value: movie.language,
    },
    {
      title: "Бюджет",
      value: movie.budget,
    },
    {
      title: "Выручка",
      value: movie.awardsSummary,
    },
    {
      title: "Режисер",
      value: movie.director,
    },
    {
      title: "Продакшн",
      value: movie.production,
    },
    {
      title: "Награды",
      value: movie.revenue,
    },
  ];

  return (
    <section className={style.movieInfo}>
      <div className="container">
        <h2 className={style.movieInfo__title}>О фильме</h2>
        <ul className={style.movieInfo__list}>
          {data.map(
            (item, index) =>
              item.value && (
                <li className={style.movieInfo__item} key={index}>
                  <span>{item.title}</span>
                  <span></span>
                  <span>{item.value}</span>
                </li>
              )
          )}
        </ul>
      </div>
    </section>
  );
};
