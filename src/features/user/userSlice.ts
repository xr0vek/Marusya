import { api } from "@app/api/axiosConfig";
import { FetchUser } from "@app/models/user";
import { createAppAsynkThunk } from "@app/redux/hooks";
import { RootState } from "@app/redux/store";
import { closeModal } from "@features/modal/modalSlice";
import { createSlice } from "@reduxjs/toolkit";

export interface InitialState {
  data: FetchUser | null;
  error: string | null;
}

const initialState: InitialState = {
  data: null,
  error: null,
};

export const fetchUser = createAppAsynkThunk("user/fetchUser", async () => {
  return api.get("profile", { withCredentials: true }).then((res) => {
    return res.data;
  });
});

export const loginUser = createAppAsynkThunk(
  "user/login",
  (user: { email: string; password: string }, thunkAPI) => {
    return api
      .post("auth/login", user, { withCredentials: true })
      .then((response) => {
        if (response.data.result) {
          thunkAPI.dispatch(fetchUser());
          thunkAPI.dispatch(closeModal());
        }
      })
      .catch((error) => {
        const errorMessage: string = error.message;
        return thunkAPI.rejectWithValue(errorMessage);
      });
  }
);

export const registerUser = createAppAsynkThunk(
  "user",
  (
    param: {
      user: { email: string; name: string; surname: string; password: string };
      changeAuthType: () => void;
    },
    thunkAPI
  ) => {
    return api
      .post("user", param.user)
      .then((response) => {
        if (response.data.success) {
          param.changeAuthType();
        }
      })
      .catch((error) => {
        return thunkAPI.rejectWithValue(error.response.data.error);
      });
  }
);

export const logoutUser = createAppAsynkThunk("user/logout", () => {
  return api
    .get("auth/logout", { withCredentials: true })
    .then((response) => response.data);
});

export const addToFavorites = createAppAsynkThunk(
  "user/addToFavorite",
  (param: { id: string }, thunkAPI) => {
    api
      .post("favorites", { id: param.id }, { withCredentials: true })
      .then((response) => {
        if (response.data.result) {
          thunkAPI.dispatch(fetchUser());
        }
      });
  }
);

export const removeFavorite = createAppAsynkThunk(
  "user/removeFavorite",
  ({ id }: { id: string }, thunkAPI) => {
    return api.delete(`favorites/${id}`, { withCredentials: true }).then(() => {
      thunkAPI.dispatch(fetchUser());
    });
  }
);

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    resetUser: () => {
      return initialState;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchUser.fulfilled, (state, action) => {
      state.data = action.payload;
      state.error = null;
    }),
      builder.addCase(logoutUser.fulfilled, () => {
        return initialState;
      }),
      builder.addCase(loginUser.rejected, (state, action) => {
        state.error = action.payload
          ? String(action.payload)
          : "Не известная ошибка";
      }),
      builder.addCase(registerUser.rejected, (state, action) => {
        state.error = action.payload
          ? String(action.payload)
          : "Не известная ошибка";
      });
  },
});

export const userReducer = userSlice.reducer;
export const selectUser = (state: RootState) => state.user;
export const { resetUser } = userSlice.actions;
