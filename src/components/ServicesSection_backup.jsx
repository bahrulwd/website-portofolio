import React, { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const ServicesSection = () => {
  const [hoveredService, setHoveredService] = useState(null);
  const [isVisible, setIsVisible] = useState(false);
  const [animationKey, setAnimationKey] = useState(0);
  const sectionRef = useRef(null);

  const services = [
    {
      id: '01',
      title: 'Full Stack Developer',
      description: 'Membangun aplikasi web dari sisi front-end hingga back-end dengan fokus pada performa, keamanan, dan user experience.',
      isHighlighted: false
    },
    {
      id: '02',
      title: 'Web Designer',
      description: 'Merancang tampilan website yang modern, responsif, dan sesuai kebutuhan klien.',
      isHighlighted: false
    },
    {
      id: '03',
      title: 'Social Media Specialist',
      description: 'Mengelola konten digital kreatif untuk meningkatkan engagement dan branding di berbagai platform media sosial.',
      isHighlighted: false
    },
    {
      id: '04',
      title: 'Graphic Designer',
      description: 'Membuat desain visual yang menarik dan konsisten, mulai dari logo, poster, hingga kebutuhan digital marketing.',
      isHighlighted: false
    }
  ];

  // Scroll-triggered animation dengan IntersectionObserver - dapat diulang
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          // Increment key untuk memicu re-animation
          setAnimationKey(prev => prev + 1);
        } else {
          // Reset animasi ketika section keluar dari viewport
          setIsVisible(false);
        }
      },
      {
        threshold: 0.25,
        rootMargin: '-80px 0px',
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section 
      id="services" 
      ref={sectionRef}
      className="min-h-screen bg-[#060709] text-white font-['Plus_Jakarta_Sans'] py-20"
    >
      <div className="max-w-6xl mx-auto px-12 lg:px-16 xl:px-20">
        
        {/* Section Header */}
        <div 
          key={`header-${animationKey}`}
          className={`text-center mb-16 transition-all duration-1200 ${
            isVisible 
              ? 'opacity-100 translate-y-0' 
              : 'opacity-0 translate-y-6'
          }`}
          style={{ 
            transitionDelay: isVisible ? '150ms' : '0ms',
            transitionTimingFunction: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
          }}
        >
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            <span className="bg-gradient-to-r from-[#825DD1] to-[#F0E8F7] bg-clip-text text-transparent">
              My Quality Services
            </span>
          </h2>
          <p className="text-white/70 text-base max-w-2xl mx-auto leading-relaxed">
            Providing professional digital solutions, from development to design,<br/>
            tailored to your needs.
          </p>
        </div>

        {/* Services List */}
        <div className="space-y-3">
          {services.map((service, index) => (
            <div
              key={service.id}
              onMouseEnter={() => setHoveredService(service.id)}
              onMouseLeave={() => setHoveredService(null)}
              className={`
                relative group cursor-pointer transition-all duration-700 ease-out
                border border-[#825DD1]/20 rounded-xl overflow-hidden
                ${service.isHighlighted || hoveredService === service.id
                  ? 'bg-gradient-to-r from-[#825DD1] to-[#9d71e0] shadow-lg shadow-[#825DD1]/30 scale-[1.01]' 
                  : 'bg-[#2C1259]/20 hover:bg-[#2C1259]/40 hover:border-[#825DD1]/40 hover:scale-[1.005]'
                }
                ${isVisible 
                  ? 'opacity-100 translate-y-0 scale-100' 
                  : 'opacity-0 translate-y-8 scale-95'
                }
              `}
              style={{ 
                transitionDelay: isVisible ? `${250 + index * 120}ms` : '0ms',
                transitionDuration: '800ms',
                transitionTimingFunction: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
              }}
            >
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-4 right-4 w-32 h-32 bg-gradient-to-br from-[#F0E8F7]/20 to-transparent rounded-full blur-2xl"></div>
                <div className="absolute bottom-4 left-4 w-24 h-24 bg-gradient-to-tr from-[#825DD1]/20 to-transparent rounded-full blur-xl"></div>
              </div>

              <div className="relative z-10 p-6 lg:p-8">
                <div className="flex items-center justify-between">
                  
                  {/* Left Content */}
                  <div className="flex items-center gap-6 flex-1">
                    {/* Service Number */}
                    <div className={`
                      text-4xl lg:text-5xl font-bold transition-all duration-300
                      ${service.isHighlighted || hoveredService === service.id
                        ? 'text-white/90' 
                        : 'text-[#825DD1]/60'
                      }
                    `}>
                      {service.id}
                    </div>

                    {/* Service Details */}
                    <div className="flex-1">
                      <h3 className={`
                        text-xl lg:text-2xl font-bold mb-3 transition-all duration-300
                        ${service.isHighlighted || hoveredService === service.id
                          ? 'text-white' 
                          : 'text-white/90'
                        }
                      `}>
                        {service.title}
                      </h3>
                      
                      <p className={`
                        text-sm lg:text-base leading-relaxed max-w-2xl transition-all duration-300
                        ${service.isHighlighted || hoveredService === service.id
                          ? 'text-white/85' 
                          : 'text-white/65'
                        }
                      `}>
                        {service.description}
                      </p>
                    </div>
                  </div>

                  {/* Arrow Icon */}
                  <div className={`
                    transition-all duration-300 transform
                    ${hoveredService === service.id 
                      ? 'rotate-0 scale-110' 
                      : service.isHighlighted 
                        ? 'rotate-0 scale-100' 
                        : '-rotate-45 scale-90'
                    }
                  `}>
                    <div className={`
                      w-10 h-10 lg:w-12 lg:h-12 rounded-full flex items-center justify-center
                      transition-all duration-300
                      ${service.isHighlighted || hoveredService === service.id
                        ? 'bg-white/20 backdrop-blur-sm' 
                        : 'bg-[#825DD1]/20 backdrop-blur-sm'
                      }
                    `}>
                      <ArrowUpRight 
                        size={20} 
                        className={`
                          transition-all duration-300
                          ${service.isHighlighted || hoveredService === service.id
                            ? 'text-white' 
                            : 'text-[#825DD1]'
                          }
                        `} 
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Hover Glow Effect */}
              {hoveredService === service.id && (
                <div className="absolute inset-0 bg-gradient-to-r from-[#825DD1]/10 to-[#F0E8F7]/5 rounded-2xl animate-pulse -z-10"></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;