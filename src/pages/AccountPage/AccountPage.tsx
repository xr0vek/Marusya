import { FC } from "react";
import style from "./AccountPage.module.scss";
import { AccountPageProps } from "./AccountPage.props.ts";
import { Link, Outlet, useLocation } from "react-router-dom";
import HeartIcon from "@public/svg/HeartIcon.svg?react";
import HumanIcon from "@public/svg/HumanIcon.svg?react";
import clsx from "clsx";
import { useAppSelector } from "@app/redux/hooks.ts";
import { selectUser } from "@features/user/userSlice.ts";

export const AccountPage: FC<AccountPageProps> = () => {
  const user = useAppSelector(selectUser);
  console.log(user);
  const { pathname } = useLocation();
  return (
    <section className={style.account}>
      <div className="container">
        <h2>Мой аккаунт</h2>
        <ul className={style.account__nav}>
          <li
            className={clsx(
              pathname === "/account/favorites" && style.underline
            )}
          >
            <HeartIcon />
            <Link to={"favorites"}>Избранные фильмы</Link>
          </li>
          <li
            className={clsx(pathname === "/account/setting" && style.underline)}
          >
            <HumanIcon />
            <Link to={"setting"}>Настройки аккаунта</Link>
          </li>
        </ul>
        {user.data ? <Outlet /> : <p>Воидите или зарегистрируйтесь</p>}
      </div>
    </section>
  );
};
