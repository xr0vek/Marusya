import { FC } from "react";
import style from "./Footer.module.scss";
import { FooterProps } from "./Footer.props.ts";
import { Link } from "react-router-dom";
import VkIcon from "@public/svg/VkIcon.svg?react";
import YoutubeIcon from "@public/svg/YoutubeIcon.svg?react";
import OkIcon from "@public/svg/OkIcon.svg?react";
import TgIcon from "@public/svg/TelegramIcon.svg?react";

export const Footer: FC<FooterProps> = () => {
  return (
    <footer className={style.footer}>
      <div className="container">
        <ul>
          <li>
            <Link to={"https://vk.com"}>
              <VkIcon />
            </Link>
          </li>
          <li>
            <Link to={"https://youtube.com"}>
              <YoutubeIcon />
            </Link>
          </li>
          <li>
            <Link to={"https://ok.ru"}>
              <OkIcon />
            </Link>
          </li>
          <li>
            <Link to={"https://web.telegram.org/k/"}>
              <TgIcon />
            </Link>
          </li>
        </ul>
      </div>
    </footer>
  );
};
