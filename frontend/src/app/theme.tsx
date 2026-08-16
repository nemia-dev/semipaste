import { createContext, useContext, useEffect, useState, type PropsWithChildren } from "react";

const THEME_STORAGE_KEY = "codedrop.theme";

export type Theme = "light" | "dark";

type ThemeContextValue = {
    theme: Theme;
    toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

function isTheme(value: string | null): value is Theme {
    return value === "light" || value === "dark";
}

function getInitialTheme(): Theme {
    if (typeof window === "undefined") {
        return "light";
    }

    let storedTheme: string | null = null;

    try {
        storedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
    } catch {
        // Fall back to the system preference when storage is unavailable.
    }

    const theme = isTheme(storedTheme)
        ? storedTheme
        : window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light";

    applyTheme(theme);
    return theme;
}

function applyTheme(theme: Theme) {
    if (typeof document === "undefined") {
        return;
    }

    document.documentElement.classList.toggle("dark", theme === "dark");
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
}

export function ThemeProvider({ children }: PropsWithChildren) {
    const [theme, setTheme] = useState<Theme>(getInitialTheme);

    useEffect(() => {
        applyTheme(theme);

        try {
            window.localStorage.setItem(THEME_STORAGE_KEY, theme);
        } catch {
            // The theme still works for the current session without storage.
        }
    }, [theme]);

    const value = {
        theme,
        toggleTheme: () => setTheme((current) => (current === "dark" ? "light" : "dark")),
    };

    return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
    const context = useContext(ThemeContext);

    if (!context) {
        throw new Error("useTheme must be used inside ThemeProvider");
    }

    return context;
}
