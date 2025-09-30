import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

const ThemeToggle: React.FC = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="p-2 rounded-lg bg-deepseek-light dark:bg-deepseek-darker hover:bg-deepseek-accent transition-all duration-300"
      aria-label="Cambiar tema"
    >
      {theme === 'dark' ? (
        <Sun size={20} className="text-yellow-400" />
      ) : (
        <Moon size={20} className="text-deepseek-accent" />
      )}
    </button>
  );
};

export default ThemeToggle;