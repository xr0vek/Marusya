import { FC } from "react";
import "./Layoute.module.scss";
import { LayouteProps } from "./Layoute.props.ts";
import { Outlet } from "react-router-dom";
import { Header } from "@widgets/Header/Header.tsx";
import { Footer } from "@widgets/Footer/Footer.tsx";
import { Modal } from "@components/Modal/Modal.tsx";

export const Layoute: FC<LayouteProps> = () => {
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
      <Modal />
    </>
  );
};
