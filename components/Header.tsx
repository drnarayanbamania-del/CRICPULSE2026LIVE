import React from 'react';
import { MoonIcon, SunIcon, MenuIcon, RadioTowerIcon } from './Icons';

interface HeaderProps {
  isDarkMode: boolean;
  toggleTheme: () => void;
}

export const Header: React.FC<HeaderProps> = ({ isDarkMode, toggleTheme }) => {
  return (
    <header className="sticky top-0 z-50 w-full glass-panel border-b border-gray-200 dark:border-white/10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo Section */}
          <div className="flex items-center gap-2">
            <div className={`p-2 rounded-xl ${isDarkMode ? 'bg-neon-blue/20 text-neon-blue' : 'bg-blue-600 text-white'}`}>
              <RadioTowerIcon className="w-6 h-6" />
            </div>
            <span className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-cyan-500 dark:from-white dark:to-gray-400">
              CricPulse 2026 LIVE
            </span>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-4">
            <button 
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-all duration-300 active:scale-95"
              aria-label="Toggle Theme"
            >
              {isDarkMode ? (
                <SunIcon className="w-5 h-5 text-yellow-400 fill-current" />
              ) : (
                <MoonIcon className="w-5 h-5 text-slate-600" />
              )}
            </button>
            <button className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 sm:hidden">
              <MenuIcon className="w-6 h-6 text-slate-800 dark:text-white" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};