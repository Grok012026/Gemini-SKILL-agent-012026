
import React from 'react';
import { PainterStyle, ThemeMode } from '../types';
import { THEME_CONFIGS } from '../constants';

interface ArtisticWrapperProps {
  style: PainterStyle;
  mode: ThemeMode;
  children: React.ReactNode;
}

const ArtisticWrapper: React.FC<ArtisticWrapperProps> = ({ style, mode, children }) => {
  const themeClass = THEME_CONFIGS[style];
  const modeClass = mode === 'dark' ? 'dark bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900';
  
  return (
    <div className={`min-h-screen w-full theme-transition ${modeClass}`}>
      <div className={`p-4 md:p-8 min-h-screen border-8 m-2 rounded-2xl transition-all duration-500 ${themeClass}`}>
        {children}
      </div>
    </div>
  );
};

export default ArtisticWrapper;
