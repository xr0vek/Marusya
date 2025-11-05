import { FC } from "react";
import style from "./TrailerModal.module.scss";
import { TrailerModalProps } from "./TrailerModal.props.ts";
import { useAppSelector } from "@app/redux/hooks.ts";
import { selectModal } from "@features/modal/modalSlice.ts";
import ReactPlayer from "react-player";

export const TrailerModal: FC<TrailerModalProps> = () => {
  const modal = useAppSelector(selectModal);
  console.log(modal);
  return (
    <div className={style.modal}>
      <ReactPlayer
        config={{
          youtube: {
            playerVars: {
              autoplay: 1,
              controls: 0,
              enablejsapi: 1,
              iv_load_policy: 1,
              disablekb: 1,
              origin: "http://localhost:5173/",
            },
          },
        }}
        width="100%"
        height="100%"
        url={`https://www.youtube.com/embed/${modal.youtubeUrl}`}
      />
    </div>
  );
};
