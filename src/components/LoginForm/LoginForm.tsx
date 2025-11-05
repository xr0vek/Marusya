import { FC, ReactElement } from "react";
import style from "./LoginForm.module.scss";
import { LoginFormProps } from "./LoginForm.props.ts";
import { Button } from "@components/Button/Button.tsx";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { LoginFormInput, LoginFromInutSchema } from "./models.ts";
import EmailIcon from "@public/svg/EmailIcon.svg?react";
import PasswordIcon from "@public/svg/PasswordIcon.svg?react";
import { useAppDispatch } from "@app/redux/hooks.ts";
import { loginUser } from "@features/user/userSlice.ts";

export const LoginForm: FC<LoginFormProps> = () => {
  const dispatch = useAppDispatch();
  const { handleSubmit, register, formState } = useForm({
    resolver: zodResolver(LoginFromInutSchema),
  });

  const { errors } = formState;

  const onSubmit = (data: LoginFormInput) => {
    dispatch(loginUser(data));
  };

  const inputs: {
    label: "email" | "password";
    placeholder: string;
    type: string;
    icon: ReactElement;
  }[] = [
    {
      label: "email",
      placeholder: "Электронная почта",
      type: "text",
      icon: <EmailIcon />,
    },
    {
      label: "password",
      placeholder: "Пароль",
      type: "text",
      icon: <PasswordIcon />,
    },
  ];

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      {inputs.map((input, index) => (
        <label htmlFor={input.label} key={index}>
          <input
            className={errors[input.label] && style.error}
            type={input.type}
            placeholder={input.placeholder}
            {...register(input.label)}
          />
          {input.icon}
        </label>
      ))}
      <Button variant="primary">Войти</Button>
    </form>
  );
};
