import React, { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Github, ExternalLink, Eye } from 'lucide-react';
import portofolio1 from '/images/portofolio/portofolio1.png';

const ProjectsSection = () => {
  const [hoveredProject, setHoveredProject] = useState(null);
  const [activeFilter, setActiveFilter] = useState('All');
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { 
    threshold: 0.05, 
    once: true,
    margin: "-50px 0px -50px 0px"
  });

  const containerVariants = {
    hidden: { opacity: 0.9 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
        delayChildren: 0.1,
        staggerChildren: 0.05
      }
    }
  };

  const itemVariants = {
    hidden: { y: 12, opacity: 0.6 },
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

  const projectCardVariants = {
    hidden: { 
      y: 20, 
      opacity: 0, 
      scale: 0.98
    },
    visible: {
      y: 0,
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.4,
        ease: "easeOut"
      }
    }
  };


  const filters = ['All', 'Web', 'Design'];

  const projects = [
    {
      id: 1,
      title: 'DriveXperience',
      description: 'This project showcases the design and development of a modern, responsive automotive website that highlights a vehicle catalog with a sleek and user-friendly interface. The website emphasizes an elegant browsing experience while helping users easily discover their ideal car.',
      image: portofolio1,
      technologies: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
      category: 'Web',
      githubUrl: '#',
      liveUrl: '#'
    },
    {
      id: 2,
      title: 'Mobile App Design',
      description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s.',
      image: '/placeholder-project.jpg',
      technologies: ['HTML', 'CSS', 'JavaScript', 'Figma', 'Canva'],
      category: 'Design',
      githubUrl: '#',
      liveUrl: '#'
    },
    {
      id: 3,
      title: 'Portfolio Website',
      description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s.',
      image: '/placeholder-project.jpg',
      technologies: ['HTML', 'CSS', 'JavaScript', 'Figma', 'Canva'],
      category: 'Web',
      githubUrl: '#',
      liveUrl: '#'
    },
    {
      id: 4,
      title: 'Brand Identity Design',
      description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s.',
      image: '/placeholder-project.jpg',
      technologies: ['HTML', 'CSS', 'JavaScript', 'Figma', 'Canva'],
      category: 'Design',
      githubUrl: '#',
      liveUrl: '#'
    },
    {
      id: 5,
      title: 'Dashboard Analytics',
      description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s.',
      image: '/placeholder-project.jpg',
      technologies: ['HTML', 'CSS', 'JavaScript', 'Figma', 'Canva'],
      category: 'Web',
      githubUrl: '#',
      liveUrl: '#'
    },
    {
      id: 6,
      title: 'Social Media Campaign',
      description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s.',
      image: '/placeholder-project.jpg',
      technologies: ['HTML', 'CSS', 'JavaScript', 'Figma', 'Canva'],
      category: 'Design',
      githubUrl: '#',
      liveUrl: '#'
    }
  ];

  const filteredProjects = activeFilter === 'All' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  return (
    <motion.section 
      id="projects" 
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
              My Recent Project
            </span>
          </motion.h2>
          
          {/* Filter Buttons */}
          <motion.div 
            className="flex items-center justify-center gap-4 mt-8"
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
            {filters.map((filter, index) => (
              <motion.button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                variants={{ hidden: { scale: 0, opacity: 0 }, visible: { scale: 1, opacity: 1 } }}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className={`
                  px-6 py-2 rounded-full text-sm font-medium transition-all duration-300
                  ${activeFilter === filter
                    ? 'bg-[#825DD1] text-white shadow-lg shadow-[#825DD1]/30'
                    : 'bg-[#2C1259]/40 text-white/70 hover:bg-[#2C1259]/60 hover:text-white/90'
                  }
                `}
              >
                {filter}
              </motion.button>
            ))}
          </motion.div>
        </motion.div>

        {/* Projects Grid */}
        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.2,
                delayChildren: 0.4
              }
            }
          }}
        >
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              variants={projectCardVariants}
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
              whileHover={{ 
                scale: 1.01, 
                y: -4,
                transition: { duration: 0.2, ease: "easeOut" }
              }}
              whileTap={{ scale: 0.98 }}
              className="relative group cursor-pointer bg-[#2C1259]/20 border border-[#825DD1]/20 rounded-xl overflow-hidden hover:bg-[#2C1259]/30 hover:border-[#825DD1]/40"
            >
              {/* Project Image */}
              <div className="relative h-48 bg-[#2C1259]/30 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                
                {/* Fallback background if image fails to load */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#825DD1]/20 to-[#2C1259]/40 flex items-center justify-center" style={{display: 'none'}}>
                  <span className="text-white/50 text-sm">Portfolio Image</span>
                </div>
                
                {/* Overlay on Hover - Simplified */}
                <div className={`
                  absolute inset-0 bg-[#0F0716]/85
                  flex items-center justify-center gap-4
                  transition-opacity duration-200
                  ${hoveredProject === project.id ? 'opacity-100' : 'opacity-0'}
                `}>
                  <button className="p-3 bg-[#825DD1]/30 border border-[#825DD1]/40 rounded-full hover:bg-[#825DD1]/50 transition-colors duration-200">
                    <Github size={18} className="text-white" />
                  </button>
                  <button className="p-3 bg-[#825DD1]/30 border border-[#825DD1]/40 rounded-full hover:bg-[#825DD1]/50 transition-colors duration-200">
                    <ExternalLink size={18} className="text-white" />
                  </button>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-lg font-bold text-white mb-3 group-hover:text-[#F0E8F7] transition-colors duration-300">
                  {project.title}
                </h3>
                
                <p className="text-white/65 text-sm leading-relaxed mb-4 line-clamp-3">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={tech}
                      className="px-2 py-1 bg-[#825DD1]/10 border border-[#825DD1]/20 rounded text-xs text-white/70"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Button */}
                <motion.button 
                  className="w-full py-2 bg-transparent border border-[#825DD1]/30 rounded-lg text-sm text-white/80 hover:bg-[#825DD1]/10 hover:border-[#825DD1]/50 hover:text-white transition-all duration-300 flex items-center justify-center gap-2"
                  whileHover={{ scale: 1.05, borderColor: "rgba(130, 93, 209, 0.8)" }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Eye size={16} />
                  <span>VIEW DOCUMENTATION</span>
                </motion.button>
              </div>

            </motion.div>
          ))}
        </motion.div>

        {/* Additional Projects Hint */}
        <motion.div 
          className="text-center mt-12"
          variants={itemVariants}
        >
        </motion.div>
      </div>
    </motion.section>
  );
};

export default ProjectsSection;