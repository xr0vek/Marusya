import { FC, ReactElement } from "react";
import style from "./RegisterForm.module.scss";
import { RegisterFormProps } from "./RegisterForm.props.ts";
import { useForm } from "react-hook-form";
import { RegisterFormInput, RegisterFormInputSchema } from "./models.ts";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@components/Button/Button.tsx";
import EmailIcon from "@public/svg/EmailIcon.svg?react";
import NameIcon from "@public/svg/EmailIcon.svg?react";
import PasswordIcon from "@public/svg/PasswordIcon.svg?react";
import { useAppDispatch } from "@app/redux/hooks.ts";
import { registerUser } from "@features/user/userSlice.ts";

export const RegisterForm: FC<RegisterFormProps> = ({ changeAuthType }) => {
  const dispatch = useAppDispatch();

  const { handleSubmit, formState, register } = useForm({
    resolver: zodResolver(RegisterFormInputSchema),
  });

  const { errors } = formState;

  const onSubmit = (data: RegisterFormInput) => {
    const { confirmPassword, ...confirmData } = data;
    dispatch(registerUser({ user: confirmData, changeAuthType }));
  };

  const inputs: {
    label: "email" | "name" | "surname" | "password" | "confirmPassword";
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
    { label: "name", placeholder: "Имя", type: "text", icon: <NameIcon /> },
    {
      label: "surname",
      placeholder: "Фамилия",
      type: "text",
      icon: <NameIcon />,
    },
    {
      label: "password",
      placeholder: "Пароль",
      type: "text",
      icon: <PasswordIcon />,
    },
    {
      label: "confirmPassword",
      placeholder: "Подтвердите пароль",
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
            {...register(input.label)}
            placeholder={input.placeholder}
          />
          {input.icon}
        </label>
      ))}
      <Button variant="primary">Создать аккаунт</Button>
    </form>
  );
};
