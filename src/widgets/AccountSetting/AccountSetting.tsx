import { FC } from "react";
import style from "./AccountSetting.module.scss";
import { AccountSettingProps } from "./AccountSetting.props.ts";
import { Button } from "@components/Button/Button.tsx";
import { useAppDispatch, useAppSelector } from "@app/redux/hooks.ts";
import { logoutUser, selectUser } from "@features/user/userSlice.ts";
import { useNavigate } from "react-router-dom";
import EmailIcon from "@public/svg/EmailIconWhite.svg?react";

export const AccountSetting: FC<AccountSettingProps> = () => {
  const dispatch = useAppDispatch();
  const user = useAppSelector(selectUser);
  const navigate = useNavigate();
  return (
    <div className={style.setting}>
      <ul className={style.setting__list}>
        <li className={style.setting__item}>
          <div className={style.setting__left}>
            {user.data?.surname[0]} {user.data?.name[0]}
          </div>
          <div className={style.setting__right}>
            <span>Имя Фамилия</span>
            <span>
              {user.data?.name} {user.data?.surname}
            </span>
          </div>
        </li>
        <li className={style.setting__item}>
          <div className={style.setting__left}>
            <EmailIcon />
          </div>
          <div className={style.setting__right}>
            <span>Електронная почта</span>
            <span>{user.data?.email}</span>
          </div>
        </li>
      </ul>
      <Button
        variant="primary"
        onClick={() => {
          dispatch(logoutUser());
          navigate("/");
        }}
      >
        Выйти
      </Button>
    </div>
  );
};
