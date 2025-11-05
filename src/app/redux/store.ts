import { Action, ThunkAction, configureStore } from "@reduxjs/toolkit";
import { userReducer } from "../../features/user/userSlice";
import { modalReducer } from "@features/modal/modalSlice";

export const store = configureStore({
  reducer: {
    user: userReducer,
    modal: modalReducer,
  },
});

export type AppStore = typeof store;
export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;
export type AppThunk = ThunkAction<void, RootState, unknown, Action>;
