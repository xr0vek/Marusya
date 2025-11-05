import { HTMLAttributes } from "react";

export interface ButtonProps extends HTMLAttributes<HTMLButtonElement> {
  variant: "primary" | "secondary" | "svg";
  isDisabled?: boolean;
}
