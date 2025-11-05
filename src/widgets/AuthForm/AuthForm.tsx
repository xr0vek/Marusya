import { FC, useState } from "react";
import style from "./AuthForm.module.scss";
import { AuthFormProps } from "./AuthForm.props.ts";
import Logo from "@public/img/logo-modal.png";
import { LoginForm } from "@components/LoginForm/LoginForm.tsx";
import { RegisterForm } from "@components/RegisterForm/RegisterForm.tsx";
import { Button } from "@components/Button/Button.tsx";
import { useAppDispatch, useAppSelector } from "@app/redux/hooks.ts";
import { resetUser, selectUser } from "@features/user/userSlice.ts";

export const AuthForm: FC<AuthFormProps> = () => {
  const user = useAppSelector(selectUser);
  const dispatch = useAppDispatch();
  const [authType, setAuthType] = useState<
    "login" | "register" | "successRegister"
  >("login");

  return (
    <div className={style.authForm}>
      <img src={Logo} alt="Logo" />
      {authType === "login" ? (
        <></>
      ) : authType === "register" ? (
        <h2>Регистрация</h2>
      ) : (
        <h2>Регистрация завершенна</h2>
      )}
      {authType === "login" ? (
        <LoginForm />
      ) : authType === "register" ? (
        <RegisterForm changeAuthType={() => setAuthType("successRegister")} />
      ) : (
        <p>Используйте вашу электронную почту</p>
      )}
      <button
        className={style.changeFormBtn}
        onClick={() => {
          dispatch(resetUser());
          authType === "login" ? setAuthType("register") : setAuthType("login");
        }}
      >
        {authType === "login"
          ? "Регистрация"
          : authType === "register"
          ? "У меня есть пароль"
          : ""}
      </button>
      {authType === "successRegister" && (
        <Button variant="primary" onClick={() => setAuthType("login")}>
          Войти
        </Button>
      )}
      {user.error ? <span>{user.error}</span> : <></>}
    </div>
  );
};
