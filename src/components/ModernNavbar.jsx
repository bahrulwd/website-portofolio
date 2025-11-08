import React, { useState, useEffect, useRef } from 'react';
import { Menu, X } from 'lucide-react';

const ModernNavbar = ({ activeSection = 'intro' }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [hoveredItem, setHoveredItem] = useState(null);
  const [activeItem, setActiveItem] = useState(activeSection);
  const [indicatorStyle, setIndicatorStyle] = useState({});
  const navRef = useRef(null);
  const indicatorRef = useRef(null);
  const itemRefs = useRef({});

  // Update activeItem when activeSection prop changes
  useEffect(() => {
    setActiveItem(activeSection);
  }, [activeSection]);

  const navItems = [
    { id: 'intro', label: 'Intro', href: '#intro' },
    { id: 'services', label: 'Services', href: '#services' },
    { id: 'projects', label: 'Projects', href: '#projects' },
    { id: 'experience', label: 'Experience', href: '#experience' },
    { id: 'skills', label: 'Skills', href: '#skills' },
    { id: 'contact', label: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Update indicator position and size based on active item
  useEffect(() => {
    const updateIndicator = () => {
      const activeRef = itemRefs.current[activeItem];
      const navContainer = navRef.current;
      
      if (activeRef && navContainer) {
        const containerRect = navContainer.getBoundingClientRect();
        const activeRect = activeRef.getBoundingClientRect();
        
        const left = activeRect.left - containerRect.left;
        const width = activeRect.width;
        
        setIndicatorStyle({
          left: `${left + 6}px`, // Small padding from left
          width: `${width - 12}px`, // Adjust for padding both sides
          height: 'calc(100% - 4px)',
          top: '2px',
        });
      }
    };

    // Small delay to ensure DOM is ready
    const timeoutId = setTimeout(updateIndicator, 50);
    
    // Update on resize
    window.addEventListener('resize', updateIndicator);
    
    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener('resize', updateIndicator);
    };
    
  }, [activeItem, isScrolled]);

  const handleNavClick = (itemId, e) => {
    e.preventDefault();
    setActiveItem(itemId);
    setIsMobileOpen(false);
    
    // Direct scroll to target section 
    const targetSection = document.getElementById(itemId);
    if (targetSection) {
      const offsetTop = targetSection.offsetTop - 80; // Adjust for navbar height
      
      // Option 1: Instant jump (no bouncing through sections)
      window.scrollTo({
        top: offsetTop,
        behavior: 'auto'
      });
      
      // Option 2: If you want controlled smooth scroll (uncomment below and comment above)
      // window.scrollTo({
      //   top: offsetTop,
      //   behavior: 'smooth'
      // });
    }
  };

  return (
    <>
      {/* Main Navbar */}
      <nav className={`
        fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out
        ${isScrolled 
          ? 'py-3 backdrop-blur-xl bg-[#0F0716]/80 border-b border-[#825DD1]/20' 
          : 'py-6 bg-transparent'
        }
      `}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-center">
            
            {/* Desktop Navigation */}
            <div 
              ref={navRef}
              className={`
                hidden md:flex items-center relative overflow-hidden navbar-container
                transition-all duration-500 ease-out
                ${isScrolled 
                  ? 'bg-[#2C1259]/60 backdrop-blur-lg border border-[#825DD1]/40 rounded-2xl p-1' 
                  : 'bg-[#2C1259]/40 backdrop-blur-md border border-[#825DD1]/30 rounded-full p-1'
                }
              `}>
              
              {/* Active indicator background - dynamic sizing based on text */}
              <div 
                ref={indicatorRef}
                className={`
                  absolute navbar-indicator
                  bg-gradient-to-r from-[#825DD1] via-[#9d71e0] to-[#825DD1]
                  shadow-lg shadow-[#825DD1]/40
                  ${isScrolled ? 'rounded-xl' : 'rounded-full'}
                `}
                style={{
                  ...indicatorStyle,
                  backgroundSize: '200% 200%',
                  animation: 'gradientRotate 3s ease infinite',
                  transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                }}
              />

              <ul className="flex items-center relative z-10">
                {navItems.map((item, index) => {
                  const isActive = activeItem === item.id;
                  const isHovered = hoveredItem === item.id;
                  
                  return (
                    <li key={item.id} className="relative">
                      <a
                        ref={(el) => itemRefs.current[item.id] = el}
                        href={item.href}
                        onClick={(e) => handleNavClick(item.id, e)}
                        onMouseEnter={() => setHoveredItem(item.id)}
                        onMouseLeave={() => setHoveredItem(null)}
                        className={`
                          flex items-center justify-center px-4 py-2
                          transition-all duration-400 ease-out relative z-10
                          text-sm font-medium group whitespace-nowrap
                          ${isScrolled ? 'rounded-xl' : 'rounded-full'}
                          ${isActive 
                            ? 'text-white font-semibold' 
                            : 'text-white/70 hover:text-white/90'
                          }
                        `}
                      >
                        {/* Text with improved animation */}
                        <span className={`
                          transition-all duration-300 ease-out
                          ${isActive 
                            ? 'scale-100 font-semibold' 
                            : isHovered 
                              ? 'scale-105' 
                              : 'scale-100'
                          }
                        `}>
                          {item.label}
                        </span>

                        {/* Subtle hover effect without interfering with active indicator */}
                        {isHovered && !isActive && (
                          <div className="absolute inset-0 bg-white/5 rounded-full transition-all duration-300" />
                        )}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className={`
                md:hidden p-3 rounded-full backdrop-blur-md border transition-all duration-300
                ${isMobileOpen 
                  ? 'bg-[#825DD1]/30 border-[#825DD1]/50 rotate-180' 
                  : 'bg-[#2C1259]/40 border-[#825DD1]/30 hover:bg-[#825DD1]/20'
                }
              `}
            >
              {isMobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation Menu */}
      <div className={`
        fixed inset-0 z-40 md:hidden transition-all duration-500 ease-out
        ${isMobileOpen 
          ? 'opacity-100 pointer-events-auto' 
          : 'opacity-0 pointer-events-none'
        }
      `}>
        {/* Backdrop */}
        <div 
          className="absolute inset-0 bg-[#0F0716]/90 backdrop-blur-lg"
          onClick={() => setIsMobileOpen(false)}
        />
        
        {/* Mobile Menu */}
        <div className={`
          absolute top-20 left-4 right-4 
          bg-[#2C1259]/80 backdrop-blur-xl border border-[#825DD1]/30 
          rounded-2xl p-6 transition-all duration-500 ease-out
          ${isMobileOpen 
            ? 'translate-y-0 scale-100' 
            : '-translate-y-10 scale-95'
          }
        `}>
          <ul className="space-y-2">
            {navItems.map((item) => {
              const isActive = activeItem === item.id;
              
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => handleNavClick(item.id, e)}
                    className={`
                      relative flex items-center justify-between p-4 rounded-xl 
                      transition-all duration-500 ease-out overflow-hidden
                      ${isActive 
                        ? 'bg-gradient-to-r from-[#825DD1] to-[#9d71e0] text-white shadow-lg shadow-[#825DD1]/30' 
                        : 'text-white/70 hover:text-white hover:bg-[#825DD1]/10 hover:translate-x-2'
                      }
                    `}
                  >
                    {/* Background effect for active */}
                    {isActive && (
                      <div className="absolute inset-0 bg-gradient-to-r from-[#825DD1] to-[#9d71e0] rounded-xl animate-active-glow" />
                    )}
                    
                    <span className={`
                      relative z-10 font-medium transition-all duration-300
                      ${isActive ? 'font-semibold text-lg' : 'text-base'}
                    `}>
                      {item.label}
                    </span>
                    
                    {isActive && (
                      <div className="relative z-10 w-2 h-2 bg-white rounded-full animate-pulse" />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </>
  );
};

export default ModernNavbar;