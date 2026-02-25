import { createContext, useState, useContext } from "react";

const ThemeContext = createContext();

export const Themes = {
    light: {
        background: '#fff',
        text: '#555',
        icon: '#555',
        border: '#ddd',
        buttonBg: '#007bff',
        buttonText: '#fff',
        avatarBg: '#d0e3fb',
    },
    dark: {
        background: '#000',
        text: '#fff',
        icon: '#ccc',
        border: '#555',
        buttonBg: '#1e90ff',
        buttonText: '#fff',
        avatarBg: '#444',
    },
}

export const ThemeProvider = ({ children }) => {
    const [isDark, setIsDark] = useState(false);
    const theme = isDark ? Themes.dark : Themes.light;
    const toggleTheme = () => setIsDark(!isDark);

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme, isDark }} >
            {children}
        </ThemeContext.Provider>
    )
}

export const useTheme = () => useContext(ThemeContext);