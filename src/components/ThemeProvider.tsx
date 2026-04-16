import React, {
  createContext,
  useState,
  useEffect,
  useContext,
  ReactNode,
} from "react";

type Theme = "light" | "dark";

interface ThemeContextProps {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextProps | undefined>(undefined);

interface ThemeProviderProps {
  children: ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const [theme, setTheme] = useState<Theme>(() => {
    const savedTheme = localStorage.getItem("theme") as Theme | null;
    if (savedTheme) {
      console.log("Loaded saved theme:", savedTheme);
      return savedTheme;
    }
    const systemPrefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;
    console.log("System prefers dark:", systemPrefersDark);
    return systemPrefersDark ? "dark" : "light";
  });

  useEffect(() => {
    console.log("Applying theme to HTML:", theme);

    const html = document.documentElement;

    // Remove both classes
    html.classList.remove("light", "dark");

    // Add current theme class
    html.classList.add(theme);

    // Also add to body for good measure
    document.body.classList.remove("light", "dark");
    document.body.classList.add(theme);

    localStorage.setItem("theme", theme);

    // Debug: Log the actual HTML classes
    console.log("HTML classes after update:", html.className);
    console.log("Body classes:", document.body.className);
  }, [theme]);

  const toggleTheme = () => {
    console.log(
      "Toggling theme from",
      theme,
      "to",
      theme === "light" ? "dark" : "light"
    );
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

// Custom hook for using the theme context
export const useTheme = (): ThemeContextProps => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};
