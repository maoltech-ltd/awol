"use client";

import { useEffect, useState } from "react";

type Mode = "light" | "dark";
const STORAGE_KEY = "theme";
const DARK_QUERY = "(prefers-color-scheme: dark)";

const apply = (mode: Mode) => {
  document.documentElement.classList.toggle("dark", mode === "dark");
};

const readPreference = (): Mode => {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "light" || stored === "dark") return stored;
  } catch {}
  return window.matchMedia(DARK_QUERY).matches ? "dark" : "light";
};

export function useThemeSwitch(): [Mode, (m: Mode) => void] {
  const [mode, setModeState] = useState<Mode>("light");

  useEffect(() => {
    setModeState(readPreference());
    const mq = window.matchMedia(DARK_QUERY);
    const onChange = () => {
      const next = readPreference();
      setModeState(next);
      apply(next);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const setMode = (m: Mode) => {
    setModeState(m);
    apply(m);
    try {
      window.localStorage.setItem(STORAGE_KEY, m);
    } catch {}
  };

  return [mode, setMode];
}
