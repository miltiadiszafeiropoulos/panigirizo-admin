import { ThemeProvider } from "styled-components";
import { useState, useEffect } from "react";

// Define your theme
const theme = {
  global: {
    white: "#ffffff",
    black: "#000000",
    blue: "#0072CE",
    red: "#e00909ff"
  }
};

export const Theme = ({ children }) => {
  // Keep theme name in localStorage just in case you need it later
  const storedTheme = localStorage.getItem("theme") || "light";
  const [currentTheme] = useState(storedTheme);

  // Always store "light" so it stays consistent
  useEffect(() => {
    localStorage.setItem("theme", "light");
  }, []);

  return (
    <ThemeProvider theme={theme}>
      {children}
    </ThemeProvider>
  );
};
