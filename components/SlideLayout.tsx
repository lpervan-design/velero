import React from 'react';
import { Theme } from '../types';

interface SlideLayoutProps {
  children: React.ReactNode;
  theme: Theme;
  pageNumber: number;
  totalPages: number;
}

const SlideLayout: React.FC<SlideLayoutProps> = ({ children, theme, pageNumber, totalPages }) => {
  let bgClass = '';
  let textClass = '';
  let accentClass = '';

  switch (theme) {
    case Theme.Navy:
      bgClass = 'bg-velero-navy';
      textClass = 'text-white';
      accentClass = 'border-velero-gold text-velero-gold';
      break;
    case Theme.Burgundy:
      bgClass = 'bg-velero-burgundy';
      textClass = 'text-white';
      accentClass = 'border-velero-gold text-velero-gold';
      break;
    case Theme.White:
      bgClass = 'bg-white';
      textClass = 'text-velero-navy';
      accentClass = 'border-velero-navy text-velero-burgundy';
      break;
  }

  return (
    <div className={`w-full h-full absolute top-0 left-0 ${bgClass} ${textClass} overflow-hidden flex flex-col p-12 transition-opacity duration-700 ease-in-out`}>
      {/* Decorative top bar */}
      <div className={`w-full h-1 mb-8 ${theme === Theme.White ? 'bg-velero-navy' : 'bg-velero-gold'} opacity-30`} />
      
      <div className="flex-grow relative flex flex-col">
        {children}
      </div>

      {/* Footer / Page Number */}
      <div className="w-full flex justify-between items-end mt-8 opacity-60 font-aviano-medium text-xs tracking-widest uppercase">
        <span>Velero Cigars</span>
        <span>{String(pageNumber).padStart(2, '0')} / {totalPages}</span>
      </div>
    </div>
  );
};

export default SlideLayout;