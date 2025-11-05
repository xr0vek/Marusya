import { FC } from "react";
import styles from "./Button.module.scss";
import { ButtonProps } from "./Button.props.ts";
import clsx from "clsx";

export const Button: FC<ButtonProps> = ({
  children,
  variant,
  isDisabled = false,
  ...props
}) => {
  return (
    <button
      className={clsx(
        styles.button,
        variant === "primary" && styles.primary,
        variant === "secondary" && styles.secondary,
        variant === "svg" && styles.svg
      )}
      disabled={isDisabled}
      {...props}
    >
      {children}
    </button>
  );
};
