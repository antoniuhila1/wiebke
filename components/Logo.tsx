
import React from 'react';

interface LogoProps {
  className?: string;
  variant?: 'nav' | 'footer';
}

const Logo: React.FC<LogoProps> = ({ className = "h-20", variant = 'nav' }) => {
  return (
    <div className={`flex items-center justify-center ${className}`}>
      <img 
        src="https://i.ibb.co/354MRjFb/Logo-Satke-5ddd-1.png" 
        alt="SATKE Hundeschule" 
        className="h-full w-auto object-contain transition-all duration-500"
        onError={(e) => {
          const target = e.target as HTMLImageElement;
          // If image fails, try fallback or show placeholder
          target.src = "https://i.ibb.co/FkG9vV8/logo-placeholder.png";
          target.onerror = null;
        }}
      />
    </div>
  );
};

export default Logo;
