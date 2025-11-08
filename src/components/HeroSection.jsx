import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Instagram, Mail, Download } from 'lucide-react';
import AnimatedButton from './AnimatedButton';
import AnimatedSocialIcon from './AnimatedSocialIcon';

const PortfolioHero = () => {
  const containerVariants = {
    hidden: { opacity: 0.9 },
    visible: {
      opacity: 1,
      transition: {
        duration: 1.5,
        ease: [0.25, 0.46, 0.45, 0.94],
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 8, opacity: 0.7 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 1.0,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    }
  };

  const titleVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 80,
        damping: 12,
        delay: 0.5
      }
    }
  };

  const imageVariants = {
    hidden: { scale: 0.8, opacity: 0, rotate: -10 },
    visible: {
      scale: 1,
      opacity: 1,
      rotate: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
        delay: 0.8
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#060709] text-white font-['Plus_Jakarta_Sans']">

      {/* Hero Section */}
      <section id="intro" className="min-h-screen flex items-center pt-20">
        <div className="max-w-6xl mx-auto px-12 lg:px-16 xl:px-20 w-full">
          <motion.div 
            className="grid lg:grid-cols-2 gap-8 items-center"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Left Content */}
            <div className="space-y-5 lg:pl-4">
              <motion.div variants={itemVariants}>
                <motion.p 
                  className="text-white/90 text-xl mb-4 font-medium"
                  variants={itemVariants}
                >
                  I am Widad
                </motion.p>
                <motion.h1 
                  className="text-3xl sm:text-4xl lg:text-4xl xl:text-5xl font-bold mb-4 leading-tight"
                  variants={titleVariants}
                >
                  <span className="bg-gradient-to-r from-[#825DD1] to-[#F0E8F7] bg-clip-text text-transparent">
                    IT Enthusiast +<br />
                    <span className="whitespace-nowrap">Full Stack Developer</span>
                  </span>
                </motion.h1>
              </motion.div>

              <motion.p 
                className="text-white/80 text-base leading-relaxed max-w-xl font-medium"
                variants={itemVariants}
              >
                Information Systems student at Universitas Negeri Semarang with a passion for full-stack web development and modern design. Skilled in creating user-friendly, visually appealing digital solutions and eager to contribute to innovative projects.
              </motion.p>

              {/* CTA and Social Links */}
              <motion.div 
                className="flex items-center gap-4 flex-wrap mt-6"
                variants={itemVariants}
              >
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <AnimatedButton 
                    icon={Download}
                    onClick={() => {
                      // Add download CV logic here
                      console.log('Download CV clicked');
                    }}
                  >
                    Download CV
                  </AnimatedButton>
                </motion.div>

                <motion.div 
                  className="flex gap-3"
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
                  <motion.div variants={{ hidden: { scale: 0 }, visible: { scale: 1 } }}>
                    <AnimatedSocialIcon 
                      href="https://linkedin.com" 
                      imageSrc="/images/sosmed/linkedin.png"
                      icon={Linkedin}
                      label="LinkedIn Profile"
                    />
                  </motion.div>
                  <motion.div variants={{ hidden: { scale: 0 }, visible: { scale: 1 } }}>
                    <AnimatedSocialIcon 
                      href="https://instagram.com" 
                      imageSrc="/images/sosmed/instagram.png"
                      icon={Instagram}
                      label="Instagram Profile"
                    />
                  </motion.div>
                  <motion.div variants={{ hidden: { scale: 0 }, visible: { scale: 1 } }}>
                    <AnimatedSocialIcon 
                      href="https://github.com" 
                      imageSrc="/images/sosmed/github.png"
                      icon={Github}
                      label="GitHub Profile"
                    />
                  </motion.div>
                  <motion.div variants={{ hidden: { scale: 0 }, visible: { scale: 1 } }}>
                    <AnimatedSocialIcon 
                      href="mailto:email@example.com" 
                      imageSrc="/images/sosmed/gmail.png"
                      icon={Mail}
                      label="Send Email"
                    />
                  </motion.div>
                </motion.div>
              </motion.div>
            </div>

            {/* Right Content - Profile Image */}
            <motion.div 
              className="flex justify-center lg:justify-end lg:pr-4"
              variants={imageVariants}
            >
              <div className="relative">
                {/* Glow Effect Behind Image */}
                <motion.div 
                  className="absolute -inset-5 bg-gradient-to-r from-[#825DD1]/20 to-[#F0E8F7]/15 blur-xl rounded-full pointer-events-none"
                  animate={{
                    scale: [1, 1.1, 1],
                    opacity: [0.3, 0.6, 0.3]
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    repeatType: "reverse"
                  }}
                ></motion.div>
                
                {/* Profile Image - Natural Style */}
                <motion.div 
                  className="relative"
                  whileHover={{ 
                    y: -10,
                    transition: { type: "spring", stiffness: 300, damping: 20 }
                  }}
                >
                  <motion.img 
                    src="/images/profile.png" 
                    alt="Widad Profile"
                    className="relative z-10 w-56 h-auto lg:w-72 object-contain drop-shadow-xl"
                    style={{
                      filter: 'drop-shadow(0 18px 35px rgba(130, 93, 209, 0.25))'
                    }}
                    animate={{
                      y: [0, -10, 0]
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      repeatType: "reverse",
                      ease: "easeInOut"
                    }}
                    onError={(e) => {
                      // Fallback jika gambar tidak ditemukan
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }}
                  />
                
                  {/* Fallback Placeholder */}
                  <div className="absolute inset-0 z-5 flex items-center justify-center text-center bg-gradient-to-br from-[#2C1259]/80 to-[#0F0716] rounded-xl border border-[#825DD1]/30 w-56 h-56 lg:w-72 lg:h-72" style={{display: 'none'}}>
                    <div>
                      <div className="w-20 h-20 bg-gradient-to-br from-[#825DD1] to-[#F0E8F7] rounded-full mx-auto mb-3 shadow-lg"></div>
                      <p className="text-white/60 text-base font-medium">Add Your Photo</p>
                      <p className="text-white/40 text-sm mt-1">Place image at /public/images/profile.png</p>
                    </div>
                  </div>
                </motion.div>

              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default PortfolioHero;