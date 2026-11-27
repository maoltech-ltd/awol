"use client";

import React from "react";
import { persistStore } from "redux-persist";
import { Provider } from "react-redux";
import store from "./store";
import { onUnauthorized } from "../api";
import { logoutUser } from "./slice/userSlice";

// Create the persistor once, not on every render.
export const persistor = persistStore(store);

onUnauthorized(() => {
  if (!store.getState().user.token) return;
  store.dispatch(logoutUser());
  if (typeof window !== "undefined" && !window.location.pathname.startsWith("/signin")) {
    const next = encodeURIComponent(window.location.pathname + window.location.search);
    window.location.assign(`/signin?next=${next}`);
  }
});

const ReduxProvider = ({ children }: { children: React.ReactNode }) => (
  <Provider store={store}>{children}</Provider>
);

export default ReduxProvider;
