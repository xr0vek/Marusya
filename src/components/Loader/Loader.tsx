import { FC } from "react";
import style from "./Loader.module.scss";
import { LoaderProps } from "./Loader.props.ts";

export const Loader: FC<LoaderProps> = () => {
  return (
    <div className="container">
      <div className={style.loader}>
        <div className={style.loader__body}></div>
        <div className={style.loader__mody}></div>
      </div>
    </div>
  );
};
