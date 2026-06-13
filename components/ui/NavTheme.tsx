"use client";

import { useEffect } from "react";

/** Rendered by pages whose top section is light — inverts nav text at top. */
export default function NavTheme({ theme }: { theme: "light" | "dark" }) {
  useEffect(() => {
    document.body.dataset.navTheme = theme;
    return () => {
      delete document.body.dataset.navTheme;
    };
  }, [theme]);
  return null;
}
