import { FC } from "react";
import style from "./RaitingMovie.module.scss";
import { RaitngMovieProps } from "./RaitingMovie.props.ts";
import StarIcon from "@public/svg/StarRaitingIcon.svg?react";
import clsx from "clsx";

export const RaitingMovie: FC<RaitngMovieProps> = ({ raiting, variant }) => {
  let colorBg = "excellent";

  switch (true) {
    case raiting < 4.2:
      colorBg = "veryBad";
      break;
    case raiting < 6.3:
      colorBg = "bad";
      break;
    case raiting < 7.5:
      colorBg = "good";
      break;
  }

  return (
    <div
      className={clsx(style.container, variant === "large" && style.large)}
      data-kind={colorBg}
    >
      <StarIcon className={style.svg} />
      <span className={style.raiting}>{raiting.toFixed(1)}</span>
    </div>
  );
};
