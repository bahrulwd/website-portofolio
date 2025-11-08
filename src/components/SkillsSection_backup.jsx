import React, { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const SkillsSection = () => {
  const [hoveredSkill, setHoveredSkill] = useState(null);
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
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0, scale: 0.8 },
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

  const skillCardVariants = {
    hidden: { 
      y: 30, 
      opacity: 0, 
      scale: 0.9,
      rotateY: -15 
    },
    visible: {
      y: 0,
      opacity: 1,
      scale: 1,
      rotateY: 0,
      transition: {
        type: "spring",
        stiffness: 120,
        damping: 15
      }
    }
  };

  const programmingSkills = [
    { name: 'HTML', icon: '/images/skills/html.png' },
    { name: 'CSS', icon: '/images/skills/css.png' },
    { name: 'JavaScript', icon: '/images/skills/javascript.png' },
    { name: 'TypeScript', icon: '/images/skills/typescript.png' },
    { name: 'Bootstrap', icon: '/images/skills/bootstrap.png' },
    { name: 'MySQL', icon: '/images/skills/mysql.png' },
    { name: 'React.JS', icon: '/images/skills/react.png' },
    { name: 'PHP', icon: '/images/skills/php.png' },
    { name: 'Laravel', icon: '/images/skills/laravel.png' }
  ];

  const designSkills = [
    { name: 'Figma', icon: '/images/skills/figma.png' },
    { name: 'Canva', icon: '/images/skills/canva.png' },
    { name: 'CorelDraw', icon: '/images/skills/coreldraw.png' },
    { name: 'Illustrator', icon: '/images/skills/illustrator.png' },
    { name: 'Photoshop', icon: '/images/skills/photoshop.png' },
    { name: 'CapCut', icon: '/images/skills/capcut.png' },
    { name: 'After Effect', icon: '/images/skills/aftereffect.png' },
    { name: 'Vue.JS', icon: '/images/skills/vue.png' },
    { name: 'Tailwind', icon: '/images/skills/tailwind.png' }
  ];

  return (
    <motion.section 
      id="skills" 
      ref={sectionRef}
      className="min-h-screen bg-[#060709] text-white font-['Plus_Jakarta_Sans'] py-20"
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={containerVariants}
    >
      <div className="max-w-7xl mx-auto px-12 lg:px-16 xl:px-20">
        
        {/* Section Header */}
        <motion.div 
          className="text-center mb-16"
          variants={itemVariants}
        >
          <motion.h2 
            className="text-3xl lg:text-4xl font-bold mb-6"
            variants={itemVariants}
          >
            <span className="bg-gradient-to-r from-[#825DD1] to-[#F0E8F7] bg-clip-text text-transparent">
              My Skills
            </span>
          </motion.h2>
          <motion.p 
            className="text-white/70 text-base max-w-3xl mx-auto leading-relaxed"
            variants={itemVariants}
          >
            Proficient in modern technologies and tools to build innovative and efficient<br/>
            digital experiences.
          </motion.p>
        </motion.div>

        {/* Programming Skills */}
        <motion.div 
          className="mb-16"
          variants={itemVariants}
        >
          <motion.div 
            className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-9 gap-6 mb-8"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.1,
                  delayChildren: 0.3
                }
              }
            }}
          >
            {programmingSkills.map((skill, index) => (
              <motion.div
                key={`programming-${skill.name}`}
                variants={skillCardVariants}
                onMouseEnter={() => setHoveredSkill(`prog-${skill.name}`)}
                onMouseLeave={() => setHoveredSkill(null)}
                whileHover={{ 
                  scale: 1.1, 
                  y: -8,
                  rotateY: 5,
                  transition: { type: "spring", stiffness: 300, damping: 20 }
                }}
                whileTap={{ scale: 0.95 }}
                className={`
                  relative overflow-hidden flex flex-col items-center p-6 bg-[#2C1259]/20 border border-[#825DD1]/20 rounded-xl
                  hover:bg-gradient-to-br hover:from-[#2C1259]/40 hover:to-[#825DD1]/20 
                  hover:border-[#825DD1]/60 hover:shadow-xl hover:shadow-[#825DD1]/20
                    transition-all duration-500 ease-out group cursor-pointer transform-gpu
                    ${hoveredSkill === `prog-${skill.name}` ? 'ring-2 ring-[#825DD1]/30' : ''}
                    ${isVisible 
                      ? 'opacity-100 translate-y-0 scale-100' 
                      : 'opacity-0 translate-y-8 scale-90'
                    }
                  `}
                  style={{ 
                    transitionDelay: isVisible ? `${350 + index * 60}ms` : '0ms',
                    transitionDuration: '600ms',
                    transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)'
                  }}
                >
                  {/* Shimmer effect */}
                  <motion.div 
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-[#F0E8F7]/10 to-transparent skew-x-12"
                    initial={{ x: "-100%" }}
                    whileHover={{ x: "100%" }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                  />
                  
                  {/* Glow effect */}
                  <motion.div 
                    className="absolute inset-0 rounded-xl bg-[#825DD1]/10 blur-xl -z-10"
                    initial={{ scale: 0, opacity: 0 }}
                    whileHover={{ scale: 1.5, opacity: 1 }}
                    transition={{ duration: 0.5 }}
                  />
                  
                  {/* Background ripple effect */}
                  <motion.div 
                    className="absolute inset-0 bg-gradient-to-r from-[#F0E8F7]/5 to-[#825DD1]/5 rounded-xl"
                    initial={{ scale: 0 }}
                    whileHover={{ scale: 1 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                  />
                  
                  {/* Skill Icon */}
                  <motion.div 
                    className="relative z-10 w-12 h-12 bg-[#825DD1]/20 rounded-lg flex items-center justify-center mb-3 p-2"
                    whileHover={{ 
                      backgroundColor: "rgba(130, 93, 209, 0.4)",
                      scale: 1.1 
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    <motion.img 
                      src={skill.icon} 
                      alt={skill.name}
                      className="w-full h-full object-contain"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.3 }}
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'block';
                      }}
                    />
                    <span className="text-2xl hidden">📦</span>
                  </motion.div>
                  
                  {/* Skill Name */}
                  <motion.span 
                    className="relative z-10 text-[#825DD1] text-sm font-medium text-center"
                    whileHover={{ 
                      color: "#F0E8F7",
                      fontWeight: 600,
                      letterSpacing: "0.05em"
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    {skill.name}
                  </motion.span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Design Skills */}
        <motion.div variants={itemVariants}>
          <motion.div 
            className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-9 gap-6"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.1,
                  delayChildren: 0.5
                }
              }
            }}
          >
            {designSkills.map((skill, index) => (
              <motion.div
                key={`design-${skill.name}`}
                variants={skillCardVariants}
                onMouseEnter={() => setHoveredSkill(`design-${skill.name}`)}
                onMouseLeave={() => setHoveredSkill(null)}
                whileHover={{ 
                  scale: 1.1, 
                  y: -8,
                  rotateY: -5,
                  transition: { type: "spring", stiffness: 300, damping: 20 }
                }}
                whileTap={{ scale: 0.95 }}
                className={`
                  relative overflow-hidden flex flex-col items-center p-6 bg-[#2C1259]/20 border border-[#825DD1]/20 rounded-xl
                    hover:bg-gradient-to-br hover:from-[#2C1259]/40 hover:to-[#825DD1]/20 
                    hover:border-[#825DD1]/60 hover:scale-110 hover:-translate-y-2
                    hover:shadow-xl hover:shadow-[#825DD1]/20
                    transition-all duration-500 ease-out group cursor-pointer transform-gpu
                    ${hoveredSkill === `design-${skill.name}` ? 'ring-2 ring-[#825DD1]/30' : ''}
                    ${isVisible 
                      ? 'opacity-100 translate-y-0 scale-100' 
                      : 'opacity-0 translate-y-8 scale-90'
                    }
                  `}
                  style={{ 
                    transitionDelay: isVisible ? `${600 + (index * 100)}ms` : '0ms',
                    transitionDuration: '800ms',
                    transitionTimingFunction: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
                  }}
                >
                  {/* Shimmer effect */}
                  <motion.div 
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-[#F0E8F7]/10 to-transparent skew-x-12"
                    initial={{ x: "-100%" }}
                    whileHover={{ x: "100%" }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                  />
                  
                  {/* Glow effect */}
                  <motion.div 
                    className="absolute inset-0 rounded-xl bg-[#825DD1]/10 blur-xl -z-10"
                    initial={{ scale: 0, opacity: 0 }}
                    whileHover={{ scale: 1.5, opacity: 1 }}
                    transition={{ duration: 0.5 }}
                  />
                  
                  {/* Background ripple effect */}
                  <motion.div 
                    className="absolute inset-0 bg-gradient-to-r from-[#F0E8F7]/5 to-[#825DD1]/5 rounded-xl"
                    initial={{ scale: 0 }}
                    whileHover={{ scale: 1 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                  />
                  
                  {/* Skill Icon */}
                  <motion.div 
                    className="relative z-10 w-12 h-12 bg-[#825DD1]/20 rounded-lg flex items-center justify-center mb-3 p-2"
                    whileHover={{ 
                      backgroundColor: "rgba(130, 93, 209, 0.4)",
                      scale: 1.1 
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    <motion.img 
                      src={skill.icon} 
                      alt={skill.name}
                      className="w-full h-full object-contain"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.3 }}
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'block';
                      }}
                    />
                    <span className="text-2xl hidden">🎨</span>
                  </motion.div>
                  
                  {/* Skill Name */}
                  <motion.span 
                    className="relative z-10 text-[#825DD1] text-sm font-medium text-center"
                    whileHover={{ 
                      color: "#F0E8F7",
                      fontWeight: 600,
                      letterSpacing: "0.05em"
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    {skill.name}
                  </motion.span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Bottom Section */}
        <motion.div 
          className="text-center mt-16"
          variants={itemVariants}
        >
          <motion.p 
            className="text-white/60 text-sm"
            variants={itemVariants}
          >
            Always learning and exploring new technologies to stay updated with the latest trends.
          </motion.p>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default SkillsSection;