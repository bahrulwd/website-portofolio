import React, { useState } from 'react';

const AnimatedButton = ({ 
  children, 
  onClick, 
  className = "", 
  variant = "primary",
  size = "md",
  icon: Icon,
  ...props 
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const baseClasses = "relative overflow-hidden group transition-all duration-500 ease-out font-semibold rounded-full flex items-center justify-center gap-2 transform-gpu";
  
  const variants = {
    primary: `
      bg-gradient-to-r from-[#2C1259] to-[#825DD1] 
      hover:from-[#825DD1] hover:to-[#2C1259] 
      border border-[#825DD1]/30 
      shadow-lg shadow-[#825DD1]/20
      hover:shadow-xl hover:shadow-[#825DD1]/30
      hover:scale-105 hover:-translate-y-1
      text-white
    `,
    secondary: `
      bg-transparent 
      border-2 border-[#825DD1]/50 
      hover:bg-[#825DD1]/10 
      hover:border-[#825DD1] 
      hover:scale-105 hover:-translate-y-1
      text-white
    `
  };

  const sizes = {
    sm: "px-4 py-2 text-xs",
    md: "px-6 py-2.5 text-sm",
    lg: "px-8 py-3 text-base"
  };

  return (
    <button
      className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
      {...props}
    >
      {/* Background ripple effect */}
      <div 
        className="absolute inset-0 bg-gradient-to-r from-[#F0E8F7]/10 to-[#825DD1]/10 rounded-full transform scale-0 group-hover:scale-100 transition-transform duration-500 ease-out"
      />
      
      {/* Shimmer effect */}
      <div 
        className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12"
      />
      
      {/* Content */}
      <span className="relative z-10 flex items-center gap-2">
        {Icon && (
          <span className={`transition-transform duration-300 ${isHovered ? 'rotate-12 scale-110' : ''}`}>
            <Icon size={16} />
          </span>
        )}
        <span className="transition-all duration-300">
          {children}
        </span>
      </span>

      {/* Glow effect on hover */}
      <div 
        className="absolute inset-0 rounded-full bg-[#825DD1]/20 blur-xl scale-0 group-hover:scale-150 transition-all duration-500 -z-10 opacity-0 group-hover:opacity-100"
      />
    </button>
  );
};

export default AnimatedButton;