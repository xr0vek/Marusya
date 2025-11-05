import { FC } from "react";
import style from "./Nav.module.scss";
import { NavProps } from "./Nav.props.ts";
import { Link, useLocation } from "react-router-dom";
import clsx from "clsx";

export const Nav: FC<NavProps> = () => {
  const { pathname } = useLocation();

  const navConfig: { path: string; name: string }[] = [
    { path: "/", name: "Главная" },
    { path: "/genres", name: "Жанры" },
  ];

  return (
    <nav className={style.nav}>
      <ul className={style.list}>
        {navConfig.map((link, index) => (
          <li
            key={index}
            className={clsx(
              style.item,
              pathname === link.path && style.underline
            )}
          >
            <Link to={link.path}>{link.name}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};
