import { createContext, useContext, useEffect, useMemo, useState } from "react";

const AppContext = createContext(null);

function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

export function AppProvider({ children }) {
  const [theme, setTheme] = useState(() => readStorage("devops-theme", "dark"));
  const [bookmarks, setBookmarks] = useState(() => readStorage("devops-bookmarks", []));
  const [favoriteCommands, setFavoriteCommands] = useState(() => readStorage("devops-favorite-commands", []));
  const [quickMode, setQuickMode] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("devops-theme", JSON.stringify(theme));
  }, [theme]);

  useEffect(() => localStorage.setItem("devops-bookmarks", JSON.stringify(bookmarks)), [bookmarks]);
  useEffect(() => localStorage.setItem("devops-favorite-commands", JSON.stringify(favoriteCommands)), [favoriteCommands]);

  const toggleBookmark = (item) => {
    setBookmarks((current) =>
      current.some((entry) => entry.id === item.id)
        ? current.filter((entry) => entry.id !== item.id)
        : [...current, item],
    );
  };

  const toggleFavoriteCommand = (item) => {
    setFavoriteCommands((current) =>
      current.some((entry) => entry.id === item.id)
        ? current.filter((entry) => entry.id !== item.id)
        : [...current, item],
    );
  };

  const value = useMemo(() => ({
    theme,
    setTheme,
    bookmarks,
    toggleBookmark,
    favoriteCommands,
    toggleFavoriteCommand,
    quickMode,
    setQuickMode,
  }), [theme, bookmarks, favoriteCommands, quickMode]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  return useContext(AppContext);
}
