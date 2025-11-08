import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Briefcase, GraduationCap } from 'lucide-react';

const ExperienceSection = () => {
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
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.4,
        ease: "easeOut"
      }
    }
  };

  const experiences = [
    {
      id: 1,
      year: '2024 - 2025',
      title: 'STAFF MEDIA UI/UX DIVISION',
      organization: 'I-Secret ILKOM UNNES',
      type: 'experience'
    },
    {
      id: 2,
      year: '2025 - Now',
      title: 'HEAD OF MEDIA UI/UX DIVISION',
      organization: 'I-Secret ILKOM UNNES',
      type: 'experience'
    },
    {
      id: 3,
      year: '2023 - 2024',
      title: 'Front End Developer',
      organization: 'Course Software Engineering',
      type: 'experience'
    }
  ];

  const education = [
    {
      id: 1,
      year: '2023 - Now',
      title: 'Information System',
      organization: 'Universitas Negeri Semarang',
      type: 'education',
      gpa: 'GPA 3.69'
    },
    {
      id: 2,
      year: '2020 - 2023',
      title: 'Mathematics and Science',
      organization: 'SMA Negeri 1 Tayu',
      type: 'education',
      gpa: 'Graduated'
    }
  ];

  const ExperienceCard = ({ item, index }) => (
    <motion.div
      variants={cardVariants}
      className="relative pl-8 pb-6 group"
    >
      {/* Timeline dot */}
      <div className="absolute left-0 top-1 w-3 h-3 bg-[#825DD1] rounded-full border-2 border-[#060709] z-10" />
      
      {/* Card content */}
      <div className="bg-[#2C1259]/20 border border-[#825DD1]/20 rounded-xl p-5 hover:bg-[#2C1259]/30 hover:border-[#825DD1]/40 transition-all duration-300">
        <div className="text-[#825DD1] text-sm font-medium mb-2">
          {item.year}
        </div>
        <h3 className="text-white font-semibold text-lg mb-1">
          {item.title}
        </h3>
        <p className="text-white/70 text-sm mb-2">
          {item.organization}
        </p>
        {item.gpa && (
          <span className="text-[#825DD1] text-xs bg-[#825DD1]/10 px-2 py-1 rounded-full">
            {item.gpa}
          </span>
        )}
      </div>
    </motion.div>
  );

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
        
        <div className="grid lg:grid-cols-2 gap-16">
          
          {/* My Experience Section */}
          <motion.div variants={containerVariants}>
            {/* Experience Header */}
            <div className="mb-12">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-[#825DD1]/20 rounded-lg">
                  <Briefcase size={24} className="text-[#825DD1]" />
                </div>
                <h2 className="text-2xl lg:text-3xl font-bold">
                  <span className="bg-gradient-to-r from-[#825DD1] to-[#F0E8F7] bg-clip-text text-transparent">
                    My Experience
                  </span>
                </h2>
              </div>
            </div>

            {/* Experience List */}
            <motion.div 
              className="relative space-y-6"
              variants={containerVariants}
            >
              {/* Timeline line */}
              <div className="absolute left-1.5 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#825DD1] to-[#825DD1]/20" />
              
              {experiences.map((exp, index) => (
                <ExperienceCard key={exp.id} item={exp} index={index} />
              ))}
            </motion.div>
          </motion.div>

          {/* My Education Section */}
          <motion.div variants={containerVariants}>
            {/* Education Header */}
            <div className="mb-12">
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
            <motion.div 
              className="relative space-y-6"
              variants={containerVariants}
            >
              {/* Timeline line */}
              <div className="absolute left-1.5 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#F0E8F7] to-[#F0E8F7]/20" />
              
              {education.map((edu, index) => (
                <ExperienceCard key={edu.id} item={edu} index={index} />
              ))}
            </motion.div>
          </motion.div>

        </div>

        {/* Bottom Section */}
        <div className="text-center mt-16">
        </div>

      </div>
    </motion.section>
  );
};

export default ExperienceSection;