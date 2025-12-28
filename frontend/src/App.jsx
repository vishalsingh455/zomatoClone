import React, { useState, useEffect } from 'react'
import AppRoutes from './routes/AppRoutes'
import ThemeToggle from './components/ThemeToggle'
const App = () => {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const body = document.body;
    if (isDark) {
      body.classList.add('dark');
    } else {
      body.classList.remove('dark');
    }
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark(!isDark);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
      <div className="absolute top-4 right-4">
        <ThemeToggle isDark={isDark} onToggle={toggleTheme} />
      </div>
      <AppRoutes />
    </div>
  )
}

export default App
