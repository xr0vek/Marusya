import { FC } from "react";
import style from "./Header.module.scss";
import { HeaderProps } from "./Header.props.ts";
import { Link, useNavigate } from "react-router-dom";
import logo from "@public/img/logo.png";
import { Nav } from "@components/Nav/Nav.tsx";
import { SearchMovie } from "@components/SearchMovie/SearchMovie.tsx";
import { useAppDispatch, useAppSelector } from "@app/redux/hooks.ts";
import { selectUser } from "@features/user/userSlice.ts";
import { openModal } from "@features/modal/modalSlice.ts";

export const Header: FC<HeaderProps> = () => {
  const dispatch = useAppDispatch();
  const { data } = useAppSelector(selectUser);
  const navigte = useNavigate();
  const handleChekAuthClick = () => {
    data
      ? navigte("/account/favorites")
      : dispatch(openModal({ typeModal: "auth" }));
  };
  return (
    <header className={style.header}>
      <div className={` ${style.container} container`}>
        <Link to={"/"}>
          <img className={style.logo} src={logo} alt="Logo" />
        </Link>
        <Nav />
        <SearchMovie />
        <button className={style.button} onClick={handleChekAuthClick}>
          {data ? data.name : "Войти"}
        </button>
      </div>
    </header>
  );
};
