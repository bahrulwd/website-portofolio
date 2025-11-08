import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Briefcase, GraduationCap } from 'lucide-react';

const ExperienceSection = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { 
    threshold: 0.1, 
    once: false,
    margin: "-100px 0px -100px 0px"
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.2,
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0, scale: 0.9 },
    visible: {
      y: 0,
      opacity: 1,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12
      }
    }
  };

  const timelineVariants = {
    hidden: { 
      scaleY: 0,
      originY: 0
    },
    visible: {
      scaleY: 1,
      transition: {
        duration: 1.2,
        ease: "easeOut",
        delay: 0.5
      }
    }
  };

  const experiences = [
    {
      id: 1,
      year: '2024 - 2025',
      title: 'STAFF MEDIA UI/UX',
      organization: 'I-Secret ILKOM UNNES',
      type: 'experience'
    },
    {
      id: 2,
      year: '2025 - Now',
      title: 'HEAD OF MEDIA UI/UX',
      organization: 'I-Secret ILKOM UNNES',
      type: 'experience'
    },
    {
      id: 3,
      year: '2024',
      title: 'WEB DESIGNER',
      organization: 'College UNNES',
      type: 'experience'
    },
    {
      id: 4,
      year: '2024',
      title: 'DIGITAL MARKETING',
      organization: 'College UNNES',
      type: 'experience'
    }
  ];

  const education = [
    {
      id: 1,
      year: '2016 - 2019',
      title: 'SMP NEGERI 1 TAYU',
      organization: '',
      type: 'education'
    },
    {
      id: 2,
      year: '2020 - 2023',
      title: 'SMA NEGERI 1 TAYU',
      organization: 'Math and Natural Science',
      type: 'education'
    },
    {
      id: 3,
      year: '2023 - Now',
      title: 'UNIVERSITAS NEGERI SEMARANG',
      organization: 'Information System',
      type: 'education'
    }
  ];

  return (
    <motion.section 
      id="experience" 
      ref={sectionRef}
      className="min-h-screen bg-[#060709] text-white font-['Plus_Jakarta_Sans'] py-20"
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={containerVariants}
    >
      <div className="max-w-7xl mx-auto px-12 lg:px-16 xl:px-20">
        
        <motion.div 
          className="grid lg:grid-cols-2 gap-16"
          variants={containerVariants}
        >
          
          {/* My Experience Section */}
          <motion.div variants={itemVariants}>
            {/* Experience Header */}
            <motion.div 
              className="mb-12"
              variants={itemVariants}
            >
              <div className="flex items-center gap-3 mb-6">
                <motion.div 
                  className="p-2 bg-[#825DD1]/20 rounded-lg"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  <Briefcase size={24} className="text-[#825DD1]" />
                </motion.div>
                <motion.h2 
                  className="text-2xl lg:text-3xl font-bold"
                  variants={itemVariants}
                >
                  <span className="bg-gradient-to-r from-[#825DD1] to-[#F0E8F7] bg-clip-text text-transparent">
                    My Experience
                  </span>
                </motion.h2>
              </div>
            </motion.div>

            {/* Experience List */}
            <div className="space-y-6">
              {experiences.map((item, index) => (
                <div
                  key={`experience-${item.id}-${animationKey}`}
                  className={`
                    relative bg-[#2C1259]/20 border border-[#825DD1]/20 rounded-xl p-6
                    hover:bg-[#2C1259]/30 hover:border-[#825DD1]/40
                    transition-all hover:scale-[1.02] hover:-translate-y-2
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
                  {/* Year Badge */}
                  <div className="text-[#825DD1] text-sm font-medium mb-3">
                    {item.year}
                  </div>
                  
                  {/* Position Title */}
                  <h3 className="text-white text-lg font-bold mb-2">
                    {item.title}
                  </h3>
                  
                  {/* Organization */}
                  {item.organization && (
                    <p className="text-white/60 text-sm">
                      {item.organization}
                    </p>
                  )}

                  {/* Decorative Element */}
                  <div className="absolute top-4 right-4 w-2 h-2 bg-[#825DD1]/30 rounded-full"></div>
                </div>
              ))}
            </div>
          </div>

          {/* My Education Section */}
          <div>
            {/* Education Header */}
            <div 
              key={`education-header-${animationKey}`}
              className={`mb-12 transition-all duration-1000 ${
                isVisible 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-6'
              }`}
              style={{ 
                transitionDelay: '200ms',
                transitionTimingFunction: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
              }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-[#825DD1]/20 rounded-lg">
                  <GraduationCap size={24} className="text-[#825DD1]" />
                </div>
                <h2 className="text-2xl lg:text-3xl font-bold">
                  <span className="bg-gradient-to-r from-[#825DD1] to-[#F0E8F7] bg-clip-text text-transparent">
                    My Education
                  </span>
                </h2>
              </div>
            </div>

            {/* Education List */}
            <div className="space-y-6">
              {education.map((item, index) => (
                <div
                  key={`education-${item.id}-${animationKey}`}
                  className={`
                    relative bg-[#2C1259]/20 border border-[#825DD1]/20 rounded-xl p-6
                    hover:bg-[#2C1259]/30 hover:border-[#825DD1]/40
                    transition-all duration-400 ease-out hover:scale-[1.01] hover:-translate-y-1
                    ${isVisible 
                      ? 'opacity-100 translate-y-0' 
                      : 'opacity-0 translate-y-6'
                    }
                  `}
                  style={{ 
                    transitionDelay: isVisible ? `${250 + index * 100}ms` : '0ms'
                  }}
                >
                  {/* Year Badge */}
                  <div className="text-[#825DD1] text-sm font-medium mb-3">
                    {item.year}
                  </div>
                  
                  {/* School/University Title */}
                  <h3 className="text-white text-lg font-bold mb-2">
                    {item.title}
                  </h3>
                  
                  {/* Major/Department */}
                  {item.organization && (
                    <p className="text-white/60 text-sm">
                      {item.organization}
                    </p>
                  )}

                  {/* Decorative Element */}
                  <div className="absolute top-4 right-4 w-2 h-2 bg-[#825DD1]/30 rounded-full"></div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Bottom Section */}
        <div 
          key={`bottom-section-${animationKey}`}
          className={`text-center mt-16 transition-all duration-500 ease-out ${
            isVisible 
              ? 'opacity-100 translate-y-0' 
              : 'opacity-0 translate-y-4'
          }`}
          style={{ transitionDelay: '800ms' }}
        >
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;