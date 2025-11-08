import React, { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const ServicesSection = () => {
  const [hoveredService, setHoveredService] = useState(null);
  const sectionRef = useRef(null);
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
        duration: 1.0,
        ease: [0.25, 0.46, 0.45, 0.94],
        delayChildren: 0.2,
        staggerChildren: 0.15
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

  const ServiceCard = ({ service, index }) => (
    <motion.div
      variants={itemVariants}
      whileHover={{ 
        scale: 1.03, 
        y: -8,
        transition: { type: "spring", stiffness: 300, damping: 20 }
      }}
      whileTap={{ scale: 0.98 }}
      className={`
        relative overflow-hidden p-8 border rounded-2xl cursor-pointer group transition-all duration-300
        ${service.isHighlighted 
          ? 'bg-[#825DD1] border-[#825DD1] text-white' 
          : 'bg-[#2C1259]/20 border-[#825DD1]/20 text-white hover:bg-[#2C1259]/30 hover:border-[#825DD1]/50 hover:shadow-lg hover:shadow-[#825DD1]/10'
        }
      `}
    >
      {/* Service Number */}
      <div 
        className={`text-6xl font-bold mb-4 transition-colors duration-300 ${
          service.isHighlighted ? 'text-white/20' : 'text-[#825DD1]/30 group-hover:text-[#825DD1]/50'
        }`}
      >
        {service.id}
      </div>
      
      {/* Service Title */}
      <h3 className="text-xl lg:text-2xl font-bold mb-4 group-hover:text-[#F0E8F7] transition-colors duration-300">
        {service.title}
      </h3>
      
      {/* Service Description */}
      <p 
        className={`text-sm leading-relaxed mb-6 transition-colors duration-300 ${
          service.isHighlighted ? 'text-white/80' : 'text-white/70 group-hover:text-white/90'
        }`}
      >
        {service.description}
      </p>
      
      {/* Arrow Icon */}
      <div className="flex justify-end">
        <ArrowUpRight 
          size={24} 
          className={`transition-all duration-300 ${
            service.isHighlighted ? 'text-white' : 'text-[#825DD1] group-hover:text-[#F0E8F7] group-hover:rotate-45 group-hover:scale-110'
          }`}
        />
      </div>
    </motion.div>
  );

  return (
    <motion.section 
      id="services" 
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
              My Services
            </span>
          </motion.h2>
          <motion.p 
            className="text-white/70 text-base max-w-3xl mx-auto leading-relaxed"
            variants={itemVariants}
          >
            Providing comprehensive digital solutions from concept to implementation with expertise across multiple domains.
          </motion.p>
        </motion.div>

        {/* Services Grid */}
        <motion.div 
          className="grid md:grid-cols-2 gap-6"
          variants={{
            hidden: { opacity: 0.8 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.1,
                delayChildren: 0.3
              }
            }
          }}
        >
          {services.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </motion.div>

        {/* Bottom Text */}
        <motion.div 
          className="text-center mt-16"
          variants={itemVariants}
        >
        </motion.div>

      </div>
    </motion.section>
  );
};

export default ServicesSection;