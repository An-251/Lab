import React, { createContext, useContext } from 'react';
import useLocalStorage from '../hooks/useLocalStorage'; // Import custom hook của chúng ta

// 1. Tạo Context
const ThemeContext = createContext();

// 2. Tạo Provider Component
export function ThemeProvider({ children }) {
    // Sử dụng custom hook để theme được lưu lại
    const [theme, setTheme] = useLocalStorage('theme', 'light'); 

    const toggleTheme = () => {
        setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
    };

    const value = {
        theme,
        toggleTheme
    };

    return (
        <ThemeContext.Provider value={value}>
            {children}
        </ThemeContext.Provider>
    );
}

// 3. Tạo một hook tiện ích để dùng context này
export function useTheme() {
    return useContext(ThemeContext);
}