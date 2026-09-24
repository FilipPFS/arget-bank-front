import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import { setAuthToken } from "../api/axiosInstance";

export const store = configureStore({
  reducer: {
    auth: authReducer,
  },
});

setAuthToken(store.getState().auth.token);
store.subscribe(() => setAuthToken(store.getState().auth.token));
