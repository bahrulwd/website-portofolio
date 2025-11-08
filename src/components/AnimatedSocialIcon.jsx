import React, { useState } from 'react';

const AnimatedSocialIcon = ({ 
  href, 
  icon: Icon, 
  imageSrc,
  label,
  className = "",
  ...props 
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`
        relative group w-10 h-10 rounded-full 
        bg-[#2C1259]/50 border border-[#825DD1]/40 
        flex items-center justify-center 
        backdrop-blur-sm overflow-hidden
        transition-all duration-500 ease-out
        hover:bg-[#825DD1]/30 hover:border-[#825DD1] 
        hover:scale-110 hover:-translate-y-1 hover:rotate-3
        hover:shadow-lg hover:shadow-[#825DD1]/30
        ${className}
      `}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      aria-label={label}
      {...props}
    >
      {/* Background pulse effect */}
      <div 
        className="absolute inset-0 bg-gradient-to-r from-[#825DD1]/20 to-[#F0E8F7]/20 rounded-full scale-0 group-hover:scale-100 transition-transform duration-500 ease-out"
      />
      
      {/* Rotating border effect */}
      <div 
        className="absolute inset-0 rounded-full border-2 border-transparent bg-gradient-to-r from-[#825DD1] to-[#F0E8F7] bg-clip-border opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: 'linear-gradient(45deg, #825DD1, #F0E8F7, #825DD1)',
          backgroundSize: '200% 200%',
          animation: isHovered ? 'gradientRotate 2s linear infinite' : 'none'
        }}
      />
      
      {/* Inner content */}
      <div className="absolute inset-0.5 bg-[#2C1259]/50 rounded-full flex items-center justify-center backdrop-blur-sm">
        <span className={`transition-all duration-300 ${isHovered ? 'scale-125 rotate-12' : ''}`}>
          {imageSrc ? (
            <img 
              src={imageSrc} 
              alt={label}
              className="w-4 h-4 object-contain"
              onError={(e) => {
                e.target.style.display = 'none';
                // Fallback to icon if image fails
                if (Icon) {
                  e.target.nextSibling.style.display = 'block';
                }
              }}
            />
          ) : Icon ? (
            <Icon size={16} />
          ) : null}
          {imageSrc && Icon && (
            <Icon size={16} style={{ display: 'none' }} />
          )}
        </span>
      </div>

      {/* Glow effect */}
      <div 
        className="absolute inset-0 rounded-full bg-[#825DD1]/30 blur-lg scale-0 group-hover:scale-150 transition-all duration-500 -z-10 opacity-0 group-hover:opacity-100"
      />
    </a>
  );
};

export default AnimatedSocialIcon;