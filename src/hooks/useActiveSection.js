import { useState, useEffect } from 'react';

const useActiveSection = (sections = []) => {
  const [activeSection, setActiveSection] = useState(sections[0] || '');

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 150; // Offset untuk navbar yang lebih akurat
      
      let currentSection = sections[0]; // Default ke section pertama
      
      // Cari section yang sedang aktif dengan logika yang lebih baik
      for (let i = sections.length - 1; i >= 0; i--) {
        const element = document.getElementById(sections[i]);
        if (element) {
          const offsetTop = element.offsetTop;
          if (scrollPosition >= offsetTop) {
            currentSection = sections[i];
            break;
          }
        }
      }

      // Update hanya jika berbeda untuk menghindari re-render berlebihan
      if (currentSection !== activeSection) {
        setActiveSection(currentSection);
      }
    };

    // Set initial active section
    handleScroll();

    // Add scroll listener dengan throttling
    let ticking = false;
    const scrollListener = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', scrollListener, { passive: true });
    
    // Cleanup
    return () => window.removeEventListener('scroll', scrollListener);
  }, [sections, activeSection]);

  return activeSection;
};

export default useActiveSection;