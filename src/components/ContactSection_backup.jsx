import React, { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Linkedin, Github, MessageCircle, Instagram, Send, ExternalLink } from 'lucide-react';
import AnimatedButton from './AnimatedButton';

const ContactSection = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    message: ''
  });
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { 
    threshold: 0.1, 
    once: false,
    margin: "-100px 0px -100px 0px"
  });

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 60, opacity: 0, scale: 0.8 },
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
    // Handle form submission logic here
    console.log('Form submitted:', formData);
  };

  const socialLinks = [
    {
      id: 1,
      platform: 'LinkedIn',
      description: 'Seek Professional Alliance',
      action: 'Join Alliance',
      icon: Linkedin,
      bgColor: 'bg-[#0A66C2]',
      hoverBg: 'hover:bg-[#004182]',
      textColor: 'text-white',
      url: '#'
    },
    {
      id: 2,
      platform: 'GitHub',
      description: 'Unfold the Codes Scrolls',
      action: 'View Documentation',
      icon: Github,
      bgColor: 'bg-[#171515]',
      hoverBg: 'hover:bg-[#0d1117]',
      textColor: 'text-white',
      url: '#'
    },
    {
      id: 3,
      platform: 'WhatsApp Business',
      description: 'Initiate Direct Comms',
      action: 'Send Signal',
      icon: MessageCircle,
      bgColor: 'bg-[#25D366]',
      hoverBg: 'hover:bg-[#1aab4c]',
      textColor: 'text-white',
      url: '#'
    },
    {
      id: 4,
      platform: 'Instagram',
      description: 'Gaze Upon Visual Realms',
      action: 'Send Signal',
      icon: Instagram,
      bgColor: 'bg-gradient-to-br from-[#833AB4] via-[#E1306C] to-[#FD1D1D]',
      hoverBg: 'hover:from-[#7209B7] hover:via-[#C13584] hover:to-[#E4405F]',
      textColor: 'text-white',
      url: '#'
    }
  ];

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
              Contact Me
            </span>
          </h2>
          <p className="text-white/70 text-base max-w-2xl mx-auto leading-relaxed">
            Let's connect to explore ideas and turn them into successful projects.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          
          {/* Left Side - Social Links */}
          <div 
            key={`social-container-${animationKey}`}
            className={`transition-all ${
              isVisible 
                ? 'opacity-100 translate-y-0 scale-100' 
                : 'opacity-0 translate-y-16 scale-95'
            }`}
            style={{ 
              transitionDelay: isVisible ? '400ms' : '0ms',
              transitionDuration: '800ms',
              transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)' // Bouncy spring
            }}
          >
            <div className="space-y-6">
              {socialLinks.map((social, index) => (
                <div
                  key={`social-${social.id}-${animationKey}`}
                  className={`
                    group relative overflow-hidden p-6 bg-[#2C1259]/20 border border-[#825DD1]/20 rounded-xl
                    hover:bg-[#2C1259]/30 hover:border-[#825DD1]/40
                    transition-all duration-500 hover:scale-[1.03] hover:-translate-y-2
                    cursor-pointer shadow-lg hover:shadow-2xl
                    ${isVisible 
                      ? 'opacity-100 translate-y-0 scale-100 rotate-0' 
                      : 'opacity-0 translate-y-20 scale-90 rotate-1'
                    }
                  `}
                  style={{ 
                    transitionDelay: isVisible ? `${600 + index * 150}ms` : '0ms',
                    transitionDuration: '700ms',
                    transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)' // Bouncy spring (trend 2024)
                  }}
                >
                  {/* Shimmer effect */}
                  <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12" />
                  
                  <div className="relative flex items-center gap-4">
                    {/* Social Icon */}
                    <div className={`p-3 ${social.bgColor} rounded-xl group-hover:scale-110 ${social.hoverBg} transition-all duration-300`}>
                      <social.icon size={32} className="text-white" />
                    </div>
                    
                    {/* Social Info */}
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-white mb-1">
                        {social.platform}
                      </h3>
                      <p className="text-white/70 text-base mb-3">
                        {social.description}
                      </p>
                      
                      {/* Action Button */}
                      <button className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#825DD1]/20 hover:bg-[#825DD1]/30 rounded-lg text-sm font-semibold text-white border border-[#825DD1]/30 hover:border-[#825DD1]/50 transition-all duration-300 group-hover:scale-105 hover:shadow-lg">
                        <span>{social.action}</span>
                        <ExternalLink size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side - Contact Form */}
          <div 
            key={`form-container-${animationKey}`}
            className={`transition-all ${
              isVisible 
                ? 'opacity-100 translate-y-0 scale-100 rotate-0' 
                : 'opacity-0 translate-y-16 scale-95 -rotate-1'
            }`}
            style={{ 
              transitionDelay: isVisible ? '500ms' : '0ms',
              transitionDuration: '800ms',
              transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)' // Bouncy spring
            }}
          >
            <form 
              key={`form-${animationKey}`}
              onSubmit={handleSubmit}
              className="space-y-6"
            >
              {/* Full Name */}
              <div 
                className={`transition-all ${
                  isVisible 
                    ? 'opacity-100 translate-y-0 rotate-0 scale-100' 
                    : 'opacity-0 translate-y-6 -rotate-2 scale-95'
                }`}
                style={{ 
                  transitionDelay: isVisible ? '900ms' : '0ms',
                  transitionDuration: '600ms',
                  transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)'
                }}
              >
                <label htmlFor="fullName" className="block text-white/80 text-sm font-medium mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-[#2C1259]/20 border border-[#825DD1]/20 rounded-lg text-white placeholder-white/40 focus:outline-none focus:border-[#825DD1]/50 focus:bg-[#2C1259]/30 transition-all duration-300 hover:border-[#825DD1]/60 hover:shadow-lg hover:shadow-[#825DD1]/10"
                  placeholder="Enter your full name"
                  required
                />
              </div>

              {/* Email */}
              <div 
                className={`transition-all ${
                  isVisible 
                    ? 'opacity-100 translate-y-0 rotate-0 scale-100' 
                    : 'opacity-0 translate-y-6 rotate-2 scale-95'
                }`}
                style={{ 
                  transitionDelay: isVisible ? '1100ms' : '0ms',
                  transitionDuration: '650ms',
                  transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)'
                }}
              >
                <label htmlFor="email" className="block text-white/80 text-sm font-medium mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-[#2C1259]/20 border border-[#825DD1]/20 rounded-lg text-white placeholder-white/40 focus:outline-none focus:border-[#825DD1]/50 focus:bg-[#2C1259]/30 transition-all duration-300 hover:border-[#825DD1]/60 hover:shadow-lg hover:shadow-[#825DD1]/10"
                  placeholder="Enter your email address"
                  required
                />
              </div>

              {/* Message */}
              <div 
                className={`transition-all ${
                  isVisible 
                    ? 'opacity-100 translate-y-0 rotate-0 scale-100' 
                    : 'opacity-0 translate-y-6 -rotate-1 scale-95'
                }`}
                style={{ 
                  transitionDelay: isVisible ? '1300ms' : '0ms',
                  transitionDuration: '700ms',
                  transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)'
                }}
              >
                <label htmlFor="message" className="block text-white/80 text-sm font-medium mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={5}
                  className="w-full px-4 py-3 bg-[#2C1259]/20 border border-[#825DD1]/20 rounded-lg text-white placeholder-white/40 focus:outline-none focus:border-[#825DD1]/50 focus:bg-[#2C1259]/30 transition-all duration-300 resize-none hover:border-[#825DD1]/60 hover:shadow-lg hover:shadow-[#825DD1]/10"
                  placeholder="Enter your message here..."
                  required
                />
              </div>

              {/* Submit Button */}
              <div 
                className={`transition-all ${
                  isVisible 
                    ? 'opacity-100 translate-y-0 rotate-0 scale-100' 
                    : 'opacity-0 translate-y-8 rotate-3 scale-90'
                }`}
                style={{ 
                  transitionDelay: isVisible ? '1500ms' : '0ms',
                  transitionDuration: '800ms',
                  transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)'
                }}
              >
                <AnimatedButton
                  type="submit"
                  variant="primary"
                  size="lg"
                  icon={Send}
                  className="w-full"
                >
                  Send Message
                </AnimatedButton>
              </div>
            </form>
          </div>

        </div>

        {/* Copyright Section */}
        <div 
          key={`copyright-${animationKey}`}
          className={`text-center mt-20 pt-8 border-t border-[#825DD1]/10 transition-all ${
            isVisible 
              ? 'opacity-100 translate-y-0 scale-100' 
              : 'opacity-0 translate-y-6 scale-95'
          }`}
          style={{ 
            transitionDelay: isVisible ? '1500ms' : '0ms',
            transitionDuration: '500ms',
            transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)'
          }}
        >
          <p className="text-white/40 text-sm">
            Copyright ©2025. All rights reserved.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;