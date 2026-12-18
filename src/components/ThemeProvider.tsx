"use client";

import * as React from "react";
import { ThemeProvider as NextThemesProvider, useTheme } from "next-themes";

function SystemThemeListener() {
  const { theme, setTheme } = useTheme();

  React.useEffect(() => {
    if (theme !== "system") return;

    const query = window.matchMedia("(prefers-color-scheme: dark)");
    const sync = () => {
      if (theme === "system") setTheme("system");
    };

    query.addEventListener("change", sync);

    return () => query.removeEventListener("change", sync);
  }, [theme, setTheme]);

  return null;
}

export function ThemeProvider({
  children,
  ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
  return (
    <NextThemesProvider {...props}>
      <SystemThemeListener />
      {children}
    </NextThemesProvider>
  );
}
