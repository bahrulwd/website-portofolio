import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const Footer = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { 
    threshold: 0.1, 
    once: true,
    margin: "-50px 0px -50px 0px"
  });

  const containerVariants = {
    hidden: { opacity: 0.8 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    }
  };

  const textVariants = {
    hidden: { y: 20, opacity: 0.7 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
        duration: 0.6
      }
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <motion.footer 
      ref={sectionRef}
      className="bg-[#060709] text-white font-['Plus_Jakarta_Sans'] py-8 border-t border-white/10"
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={containerVariants}
    >
      <div className="max-w-7xl mx-auto px-12 lg:px-16 xl:px-20">
        <motion.div 
          className="text-center"
          variants={textVariants}
        >
          <motion.p 
            className="text-white/70 text-sm"
            whileHover={{ 
              color: 'rgba(255, 255, 255, 0.9)',
              transition: { duration: 0.3 }
            }}
          >
            Copyright ©{currentYear}. All rights reserved.
          </motion.p>
        </motion.div>
      </div>
    </motion.footer>
  );
};

export default Footer;