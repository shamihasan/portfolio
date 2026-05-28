'use client'; // Add this directive

import React, { createContext, useState, useEffect, useContext, ReactNode } from 'react';

// Define theme types
export type ThemeName = 'purple-neon' | 'ocean-blue' | 'emerald-dark' | 'sunset-orange';

interface ThemeContextType {
  currentTheme: ThemeName;
  setTheme: (theme: ThemeName) => void;
  themes: { name: ThemeName; gradient: string }[]; // Simplified for customizer preview
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// Define the themes with their gradient values for preview in the customizer
// These gradients now correctly reference the generic CSS variables
const themesConfig = [
  {
    name: 'purple-neon',
    gradient: 'linear-gradient(to right, var(--gradient-start), var(--gradient-end))',
  },
  {
    name: 'ocean-blue',
    gradient: 'linear-gradient(to right, var(--gradient-start), var(--gradient-end))',
  },
  {
    name: 'emerald-dark',
    gradient: 'linear-gradient(to right, var(--gradient-start), var(--gradient-end))',
  },
  {
    name: 'sunset-orange',
    gradient: 'linear-gradient(to right, var(--gradient-start), var(--gradient-end))',
  },
];

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [currentTheme, setCurrentTheme] = useState<ThemeName>(() => {
    // Initialize theme from localStorage or default to 'purple-neon'
    if (typeof window !== 'undefined') {
      return (localStorage.getItem('theme') as ThemeName) || 'purple-neon';
    }
    return 'purple-neon';
  });

  useEffect(() => {
    // Apply theme to the documentElement (html tag) and save to localStorage
    if (typeof window !== 'undefined') {
      localStorage.setItem('theme', currentTheme);
      document.documentElement.setAttribute('data-theme', currentTheme);
    }
  }, [currentTheme]);

  const setTheme = (theme: ThemeName) => {
    setCurrentTheme(theme);
  };

  return (
    <ThemeContext.Provider value={{ currentTheme, setTheme, themes: themesConfig }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
