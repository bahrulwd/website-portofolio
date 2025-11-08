import React, { useState } from 'react';
import { motion, useInView } from 'framer-motion';

const SkillsSection = () => {
  const [hoveredSkill, setHoveredSkill] = useState(null);
  const sectionRef = React.useRef(null);
  const isInView = useInView(sectionRef, { 
    threshold: 0.05, 
    once: true,
    margin: "-50px 0px -50px 0px"
  });

  const containerVariants = {
    hidden: { opacity: 0.8 },
    visible: {
      opacity: 1,
      transition: {
        duration: 1.2,
        ease: [0.25, 0.46, 0.45, 0.94],
        delayChildren: 0.1,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 15, opacity: 0.6 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    }
  };

  const skillCardVariants = {
    hidden: { 
      y: 10, 
      opacity: 0.7
    },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.46, 0.45, 0.94]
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

  const SkillCard = ({ skill, type, index }) => (
    <motion.div
      variants={skillCardVariants}
      whileHover={{ 
        scale: 1.05, 
        y: -5,
        transition: { type: "spring", stiffness: 400, damping: 25 }
      }}
      whileTap={{ scale: 0.98 }}
      className="flex flex-col items-center p-6 bg-[#2C1259]/20 border border-[#825DD1]/20 rounded-xl hover:bg-[#2C1259]/30 hover:border-[#825DD1]/50 transition-colors duration-300 cursor-pointer"
    >
      {/* Skill Icon */}
      <div className="w-12 h-12 bg-[#825DD1]/20 rounded-lg flex items-center justify-center mb-3 p-2">
        <img 
          src={skill.icon} 
          alt={skill.name}
          className="w-full h-full object-contain"
          onError={(e) => {
            e.target.style.display = 'none';
            e.target.nextSibling.style.display = 'block';
          }}
        />
        <span className="text-2xl hidden">{type === 'programming' ? '📦' : '🎨'}</span>
      </div>
      
      {/* Skill Name */}
      <span className="text-[#825DD1] text-sm font-medium text-center">
        {skill.name}
      </span>
    </motion.div>
  );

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
              <SkillCard key={skill.name} skill={skill} type="programming" index={index} />
            ))}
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
              <SkillCard key={skill.name} skill={skill} type="design" index={index} />
            ))}
          </motion.div>
        </motion.div>

        {/* Bottom Section */}
        <motion.div 
          className="text-center mt-16"
          variants={itemVariants}
        >
        </motion.div>

      </div>
    </motion.section>
  );
};

export default SkillsSection;