import React, { useState, useEffect, useRef } from 'react';
import { useTheme, ThemeName } from '../context/ThemeContext';
import { PaintBrushIcon } from '@heroicons/react/24/solid'; // Assuming @heroicons/react is installed

export default function ThemeCustomizer() {
  const { currentTheme, setTheme, themes } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Close panel when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        panelRef.current &&
        !panelRef.current.contains(event.target as Node) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    } else {
      document.removeEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  // Determine the indicator dot color based on the current theme's accent
  const getIndicatorDotColor = (themeName: ThemeName) => {
    switch (themeName) {
      case 'purple-neon': return 'bg-pink-500';
      case 'ocean-blue': return 'bg-cyan-400';
      case 'emerald-dark': return 'bg-teal-400';
      case 'sunset-orange': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="fixed bottom-8 right-8 z-50">
      {/* Floating Theme Switcher Button */}
      <button
        ref={buttonRef}
        onClick={() => setIsOpen(!isOpen)}
        className="relative w-14 h-14 rounded-full bg-gradient-to-br from-purple-600 to-pink-500 text-white flex items-center justify-center shadow-lg hover:scale-110 transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500"
        aria-label="Open theme customizer"
      >
        <PaintBrushIcon className="w-7 h-7" />
        {/* Active theme indicator dot */}
        <span
          className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-gray-900 transition-all duration-300 ease-in-out
            ${getIndicatorDotColor(currentTheme)}
          `}
          style={{ transform: isOpen ? 'scale(0)' : 'scale(1)' }} // Hide when panel is open
        ></span>
      </button>

      {/* Glassmorphism Palette Selector Panel */}
      <div
        ref={panelRef}
        className={`absolute bottom-full right-0 mb-4 w-64 p-4 rounded-xl shadow-2xl backdrop-blur-lg bg-white/10 border border-white/20 transform transition-all duration-300 ease-in-out
          ${isOpen ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-4 scale-95 pointer-events-none'}
        `}
      >
        <h3 className="text-lg font-semibold text-white mb-4">Choose Theme</h3>
        <div className="grid grid-cols-2 gap-4">
          {themes.map((theme) => (
            <button
              key={theme.name}
              onClick={() => setTheme(theme.name)}
              className={`relative flex flex-col items-center p-2 rounded-lg transition-all duration-200 ease-in-out
                ${currentTheme === theme.name ? 'ring-2 ring-offset-2 ring-white/50' : 'hover:scale-105'}
              `}
              style={{ background: theme.gradient }}
              aria-label={`Select ${theme.name} theme`}
            >
              <div
                className={`w-10 h-10 rounded-full border-2 border-white/50 mb-2 transition-all duration-200 ease-in-out
                  ${currentTheme === theme.name ? 'scale-110 ring-2 ring-white' : ''}
                `}
                style={{
                  background: theme.gradient,
                }}
              ></div>
              <span className="text-xs font-medium text-white capitalize">
                {theme.name.replace('-', ' ')}
              </span>
              {currentTheme === theme.name && (
                <span className="absolute top-1 right-1 text-white text-xs">✓</span>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
