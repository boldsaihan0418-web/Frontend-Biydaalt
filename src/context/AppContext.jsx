import { createContext, useState, useContext, useEffect } from 'react';

// Context үүсгэх [cite: 56]
const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [theme, setTheme] = useState('light');

  // Theme солих функц [cite: 58]
  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  // Theme өөрчлөгдөх бүрт body дээр класс нэмэх (CSS-ээр өнгө солиход хэрэгтэй)
  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  return (
    <AppContext.Provider value={{ theme, toggleTheme }}>
      {/* Зааварт заасанчлан Context-ийг зөвхөн олон компонентод 
        хэрэгтэй үед ашиглаж байна[cite: 64].
      */}
      <div className={theme === 'dark' ? 'dark-mode-wrapper' : 'light-mode-wrapper'}>
        {children}
      </div>
    </AppContext.Provider>
  );
};

// Custom hook үүсгэх
export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};