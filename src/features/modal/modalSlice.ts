import { RootState } from "@app/redux/store";
import { createSlice } from "@reduxjs/toolkit";

export interface InitialState {
  isOpen: boolean;
  typeModal: "auth" | "trailer" | null;
  youtubeUrl?: string | null;
}

const initialState: InitialState = {
  isOpen: false,
  typeModal: null,
  youtubeUrl: null,
};

const modalSlice = createSlice({
  name: "modal",
  initialState,
  reducers: {
    openModal: (state, action) => {
      console.log(action.payload);
      state.isOpen = true;
      switch (action.payload.typeModal) {
        case "auth":
          state.typeModal = "auth";
          break;
        case "trailer":
          state.typeModal = "trailer";
          state.youtubeUrl = action.payload.url;
      }
    },
    closeModal: () => {
      return initialState;
    },
  },
});

export const modalReducer = modalSlice.reducer;
export const { openModal, closeModal } = modalSlice.actions;
export const selectModal = (state: RootState) => state.modal;
