import { FC, ReactElement, useEffect } from "react";
import style from "./Modal.module.scss";
import { ModalProps } from "./Modal.props.ts";
import { useAppDispatch, useAppSelector } from "@app/redux/hooks.ts";
import { closeModal, selectModal } from "@features/modal/modalSlice.ts";
import { AuthForm } from "@widgets/AuthForm/AuthForm.tsx";
import CloseIcon from "@public/svg/CloseModalIcon.svg?react";
import { resetUser } from "@features/user/userSlice.ts";
import { TrailerModal } from "@components/TrailerModal/TrailerModal.tsx";

export const Modal: FC<ModalProps> = () => {
  const dispatch = useAppDispatch();
  const { isOpen, typeModal } = useAppSelector(selectModal);

  const handleCloseModal = () => {
    dispatch(closeModal());
    dispatch(resetUser());
  };

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        handleCloseModal();
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  let content: ReactElement = <></>;

  switch (typeModal) {
    case "auth":
      content = <AuthForm />;
      break;
    case "trailer":
      content = <TrailerModal />;
      break;
  }

  if (!isOpen) return null;

  return (
    <div className={style.modal}>
      <div className={style.modalContainer}>
        {content}
        <button className={style.closeBtn} onClick={handleCloseModal}>
          <CloseIcon />
        </button>
      </div>
    </div>
  );
};
