import React, { useState, useRef, useMemo } from 'react';
import { motion, useInView } from 'framer-motion';
import { Linkedin, Github, MessageCircle, Instagram, Send, ExternalLink } from 'lucide-react';
import AnimatedButton from './AnimatedButton';

// Move SocialCard outside to prevent re-render on form changes
const SocialCard = React.memo(({ social, index, cardVariants }) => (
  <motion.div
    variants={cardVariants}
    whileHover={{ 
      scale: 1.05, 
      y: -10,
      rotateY: 5,
      transition: { type: "spring", stiffness: 300, damping: 20 }
    }}
    whileTap={{ scale: 0.95 }}
    className="group"
  >
    <div className={`
      ${social.bgColor} ${social.hoverBg} ${social.textColor}
      p-6 rounded-xl transition-all duration-300 cursor-pointer
      hover:shadow-xl hover:shadow-black/20
      border border-white/10 hover:border-white/20
    `}>
      <div className="flex items-center justify-between mb-4">
        <motion.div
          whileHover={{ rotate: 10, scale: 1.1 }}
          transition={{ type: "spring", stiffness: 400, damping: 15 }}
        >
          {social.imageSrc ? (
            <img 
              src={social.imageSrc} 
              alt={social.platform}
              className="w-7 h-7 object-contain"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'block';
              }}
            />
          ) : null}
          <social.icon 
            size={28} 
            style={{ display: social.imageSrc ? 'none' : 'block' }}
          />
        </motion.div>
        <motion.div
          whileHover={{ x: 5 }}
          transition={{ type: "spring", stiffness: 400, damping: 15 }}
        >
          <ExternalLink size={20} className="opacity-60 group-hover:opacity-100" />
        </motion.div>
      </div>
      
      <motion.h3 
        className="font-semibold text-lg mb-2"
        whileHover={{ x: 2 }}
      >
        {social.platform}
      </motion.h3>
      <motion.p 
        className="text-sm opacity-80 mb-4"
        whileHover={{ x: 2 }}
      >
        {social.description}
      </motion.p>
      <motion.div 
        className="text-xs font-medium opacity-70 group-hover:opacity-100"
        whileHover={{ x: 2 }}
      >
        {social.action} →
      </motion.div>
    </div>
  </motion.div>
));

const ContactSection = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    message: ''
  });
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { 
    threshold: 0.05, 
    once: true,
    margin: "-50px 0px -50px 0px"
  });

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0.85 },
    visible: {
      opacity: 1,
      transition: {
        duration: 1.2,
        ease: [0.25, 0.46, 0.45, 0.94],
        delayChildren: 0.3,
        staggerChildren: 0.18
      }
    }
  };

  const itemVariants = {
    hidden: { y: 12, opacity: 0.7 },
    visible: {
      y: 0,
      opacity: 1,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
        duration: 0.8
      }
    }
  };

  const cardVariants = {
    hidden: { 
      y: 40, 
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

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  // Use useMemo to prevent re-creation of social links on every render
  const socialLinks = useMemo(() => [
    {
      id: 1,
      platform: 'LinkedIn',
      description: 'Connect Professionally',
      action: 'View Profile',
      icon: Linkedin,
      imageSrc: '/images/sosmed/linkedin.png',
      bgColor: 'bg-[#0A66C2]',
      hoverBg: 'hover:bg-[#004182]',
      textColor: 'text-white',
      url: '#'
    },
    {
      id: 2,
      platform: 'GitHub',
      description: 'Explore Code Repository',
      action: 'View Documentation',
      icon: Github,
      imageSrc: '/images/sosmed/github.png',
      bgColor: 'bg-[#171515]',
      hoverBg: 'hover:bg-[#0d1117]',
      textColor: 'text-white',
      url: '#'
    },
    {
      id: 3,
      platform: 'WhatsApp Business',
      description: 'Direct Communication',
      action: 'Send Message',
      icon: MessageCircle,
      imageSrc: '/images/sosmed/whatsapp.png',
      bgColor: 'bg-[#25D366]',
      hoverBg: 'hover:bg-[#1aab4c]',
      textColor: 'text-white',
      url: '#'
    },
    {
      id: 4,
      platform: 'Instagram',
      description: 'Visual Portfolio',
      action: 'View Gallery',
      icon: Instagram,
      imageSrc: '/images/sosmed/instagram.png',
      bgColor: 'bg-gradient-to-br from-[#833AB4] via-[#E1306C] to-[#FD1D1D]',
      hoverBg: 'hover:from-[#7209B7] hover:via-[#C13584] hover:to-[#E4405F]',
      textColor: 'text-white',
      url: '#'
    }
  ], []); // Empty dependency array since social links are static

  return (
    <motion.section 
      id="contact" 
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
              Get In Touch
            </span>
          </motion.h2>
          <motion.p 
            className="text-white/70 text-base max-w-2xl mx-auto leading-relaxed"
            variants={itemVariants}
          >
            Ready to bring your ideas to life? Let's collaborate and create something amazing together.
          </motion.p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          
          {/* Contact Information */}
          <motion.div variants={itemVariants}>
            <motion.h3 
              className="text-2xl font-bold mb-8"
              variants={itemVariants}
            >
              <span className="bg-gradient-to-r from-[#825DD1] to-[#F0E8F7] bg-clip-text text-transparent">
                Connect With Me
              </span>
            </motion.h3>
            
            <motion.div 
              className="grid sm:grid-cols-2 gap-4"
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: {
                    staggerChildren: 0.1,
                    delayChildren: 0.2
                  }
                }
              }}
            >
              {socialLinks.map((social, index) => (
                <SocialCard key={social.id} social={social} index={index} cardVariants={cardVariants} />
              ))}
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div variants={itemVariants}>
            <motion.h3 
              className="text-2xl font-bold mb-8"
              variants={itemVariants}
            >
              <span className="bg-gradient-to-r from-[#825DD1] to-[#F0E8F7] bg-clip-text text-transparent">
                Send Message
              </span>
            </motion.h3>

            <motion.form 
              onSubmit={handleSubmit} 
              className="space-y-6"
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
              {/* Full Name */}
              <motion.div variants={cardVariants}>
                <label htmlFor="fullName" className="block text-white/80 text-sm font-medium mb-2">
                  Full Name
                </label>
                <motion.input
                  type="text"
                  id="fullName"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-[#2C1259]/20 border border-[#825DD1]/20 rounded-lg text-white placeholder-white/40 focus:outline-none focus:border-[#825DD1]/50 focus:bg-[#2C1259]/30 transition-all duration-300"
                  placeholder="Enter your full name"
                  required
                  whileFocus={{ scale: 1.02, borderColor: "rgba(130, 93, 209, 0.6)" }}
                />
              </motion.div>

              {/* Email */}
              <motion.div variants={cardVariants}>
                <label htmlFor="email" className="block text-white/80 text-sm font-medium mb-2">
                  Email
                </label>
                <motion.input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-[#2C1259]/20 border border-[#825DD1]/20 rounded-lg text-white placeholder-white/40 focus:outline-none focus:border-[#825DD1]/50 focus:bg-[#2C1259]/30 transition-all duration-300"
                  placeholder="Enter your email address"
                  required
                  whileFocus={{ scale: 1.02, borderColor: "rgba(130, 93, 209, 0.6)" }}
                />
              </motion.div>

              {/* Message */}
              <motion.div variants={cardVariants}>
                <label htmlFor="message" className="block text-white/80 text-sm font-medium mb-2">
                  Message
                </label>
                <motion.textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={5}
                  className="w-full px-4 py-3 bg-[#2C1259]/20 border border-[#825DD1]/20 rounded-lg text-white placeholder-white/40 focus:outline-none focus:border-[#825DD1]/50 focus:bg-[#2C1259]/30 transition-all duration-300 resize-none"
                  placeholder="Tell me about your project..."
                  required
                  whileFocus={{ scale: 1.02, borderColor: "rgba(130, 93, 209, 0.6)" }}
                />
              </motion.div>

              {/* Submit Button */}
              <motion.div 
                variants={cardVariants}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <AnimatedButton
                  type="submit"
                  icon={Send}
                  className="w-full"
                >
                  Send Message
                </AnimatedButton>
              </motion.div>
            </motion.form>
          </motion.div>

        </div>

        {/* Bottom Message */}
        <motion.div 
          className="text-center mt-16"
          variants={itemVariants}
        >
        </motion.div>

      </div>
    </motion.section>
  );
};

export default ContactSection;