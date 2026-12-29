import { configureStore } from "@reduxjs/toolkit";
import authReducer, { getProfile } from "./authSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
  },
});

if (store.getState().auth.token) {
  store.dispatch(getProfile());
}
