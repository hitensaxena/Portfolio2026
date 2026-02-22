import { useState, useEffect, memo } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import imgHeroShot from "figma:asset/c38bbfdb6385c6d2fe0b98522b87e38cca072eb5.png";

/**
 * HeroSection Component - Optimized Version
 * 
 * Clean, well-organized hero section with maintained visual design
 * All original colors, animations, and functionality preserved
 * FIXED: Added proper ID for navigation
 */

// Brand icon component with original styling
const BrandIcon = memo(() => {
  return (
    <div className="relative size-8 md:size-10">
      <div className="absolute inset-0 bg-[#51a351]/20 rounded-lg blur-md opacity-30"></div>
      <svg
        className="relative z-10 block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 24 24"
      >
        <path
          d="M12 5L19 12L12 19L5 12L12 5Z"
          fill="url(#brandGradient)"
        />
        <defs>
          <linearGradient id="brandGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#51a351" />
            <stop offset="50%" stopColor="#459945" />
            <stop offset="100%" stopColor="#51a351" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
});

// Typewriter effect component with original animation
const TypewriterText = memo(({ text, delay = 0 }: { text: string; delay?: number }) => {
  const [displayedText, setDisplayedText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    const startTimer = setTimeout(() => {
      if (currentIndex < text.length) {
        const timer = setTimeout(() => {
          setDisplayedText(text.slice(0, currentIndex + 1));
          setCurrentIndex(currentIndex + 1);
        }, 80);
        return () => clearTimeout(timer);
      } else {
        // Hide cursor after typing is complete
        const hideTimer = setTimeout(() => setShowCursor(false), 1000);
        return () => clearTimeout(hideTimer);
      }
    }, delay);

    return () => clearTimeout(startTimer);
  }, [currentIndex, text, delay]);

  useEffect(() => {
    if (currentIndex < text.length) {
      const cursorTimer = setInterval(() => {
        setShowCursor(prev => !prev);
      }, 500);
      return () => clearInterval(cursorTimer);
    }
  }, [currentIndex, text.length]);

  return (
    <>
      {displayedText}
      {showCursor && (
        <span className="inline-block w-0.5 h-[1.2em] bg-[#51a351] ml-1" />
      )}
    </>
  );
});

// Hero content section
const HeroContent = memo(() => {
  const handleViewWork = () => {
    const featuredWorkSection = document.getElementById('featuredwork');
    if (featuredWorkSection) {
      // Calculate offset for fixed navigation
      const navHeight = 80;
      const elementPosition = featuredWorkSection.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navHeight;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const handleDownloadResume = () => {
    window.open('https://drive.google.com/file/d/1rs4Ijx2W40B2K95RhE47cWpy8XjMkQ4z/view?usp=sharing', '_blank');
  };

  // Statistics data
  const stats = [
    { label: "Years Experience", value: "6+" },
    { label: "Projects Completed", value: "100+" },
    { label: "Happy Clients", value: "25+" }
  ];

  return (
    <div className="relative z-10 flex flex-col gap-8 md:gap-12 w-full">
      {/* Greeting section */}
      <motion.div
        className="relative"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <div className="flex items-center gap-4 mb-8">
          <BrandIcon />
          <div className="relative">
            <p className="text-lg md:text-xl font-semibold text-gray-700">
              Hi, I'm{" "}
              <span className="text-[#51a351] relative">
                Hiten Saxena
                <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-[#51a351]/30 block" />
              </span>
            </p>
          </div>
        </div>

        {/* Main title */}
        <div className="space-y-4">
          <motion.h1 
            className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-gray-900 leading-[1.1] tracking-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <span className="block relative">
              Product Designer &
              <span className="absolute -inset-2 bg-gradient-to-r from-[#51a351]/10 via-transparent to-[#51a351]/10 -skew-y-1 -z-10 block opacity-80" />
            </span>
            
            <span className="block relative mt-2">
              <span className="bg-gradient-to-r from-[#51a351] via-[#459945] to-[#51a351] bg-clip-text text-transparent [.fallback_&]:text-[#51a351]">
                <TypewriterText text="Frontend Developer" delay={600} />
              </span>
              <span className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-[#51a351] to-[#459945] opacity-30 block" />
            </span>
          </motion.h1>
        </div>
      </motion.div>

      {/* Description */}
      <motion.div
        className="relative"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
      >
        <p className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-2xl">
          With over{" "}
          <span className="font-semibold text-[#51a351] relative">
            6 years of experience
            <span className="absolute -bottom-0.5 left-0 w-full h-0.5 bg-[#51a351]/30 block" />
          </span>
          {" "}leveraging insights in user psychology and aesthetics, my approach enhances functionality with visual elegance, creating{" "}
          <span className="font-semibold text-gray-800">
            sleek, user-friendly experiences
          </span>
          {" "}that drive meaningful results.
        </p>
      </motion.div>

      {/* CTA buttons */}
      <motion.div
        className="flex flex-col sm:flex-row gap-4 md:gap-6 w-full"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.0 }}
      >
        {/* Primary CTA */}
        <button
          className="group relative overflow-hidden bg-gradient-to-r from-[#51a351] to-[#459945] text-white px-6 sm:px-8 py-4 sm:py-5 rounded-2xl font-semibold text-base sm:text-lg shadow-lg hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-[#51a351] focus:ring-offset-2 transition-all duration-300 hover:scale-105 flex-1 sm:flex-none min-w-0"
          onClick={handleViewWork}
        >
          <span className="relative z-10 flex items-center justify-center gap-3">
            <svg 
              className="w-6 h-6 sm:w-7 sm:h-7 flex-shrink-0" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
            <span className="hidden xs:inline sm:inline">View My Work</span>
            <span className="xs:hidden sm:hidden">View Work</span>
            <svg 
              className="w-5 h-5 sm:w-6 sm:h-6 group-hover:translate-x-1 transition-transform duration-300 flex-shrink-0" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </span>
        </button>

        {/* Secondary CTA */}
        <button
          className="group relative bg-white text-gray-700 px-6 sm:px-8 py-4 sm:py-5 rounded-2xl font-semibold text-base sm:text-lg border-2 border-gray-200 hover:border-[#51a351] shadow-sm hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#51a351] focus:ring-offset-2 transition-all duration-300 hover:scale-105 flex-1 sm:flex-none min-w-0"
          onClick={handleDownloadResume}
        >
          <span className="relative z-10 flex items-center justify-center gap-3">
            <svg
              className="w-6 h-6 sm:w-7 sm:h-7 text-[#51a351] flex-shrink-0"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <span className="hidden xs:inline sm:inline">Download Resume</span>
            <span className="xs:hidden sm:hidden">Resume</span>
          </span>
        </button>
      </motion.div>

      {/* Statistics */}
      <motion.div
        className="flex items-center gap-8 pt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.2 }}
      >
        {stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <div className="text-2xl md:text-3xl font-bold text-[#51a351] mb-1">
              {stat.value}
            </div>
            <div className="text-sm text-gray-600 font-medium">{stat.label}</div>
          </div>
        ))}
      </motion.div>
    </div>
  );
});

// Hero image section with floating skill badges
const HeroImage = memo(() => {
  return (
    <motion.div
      className="relative w-full flex justify-center lg:justify-end"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 1, delay: 0.4 }}
    >
      <div className="relative">
        {/* Background glow effect */}
        <div className="absolute -inset-8 bg-gradient-to-r from-[#51a351]/10 via-transparent to-[#51a351]/10 rounded-full blur-3xl opacity-60" />

        {/* Main image container */}
        <div
          className="relative w-full max-w-[500px] lg:max-w-[600px] aspect-[4/3] bg-center bg-cover bg-no-repeat rounded-3xl lg:rounded-[3rem] shadow-2xl overflow-hidden hover:scale-105 transition-transform duration-500"
          style={{
            backgroundImage: `url('${imgHeroShot}')`,
          }}
        >
          {/* Overlay gradients */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#51a351]/20 via-transparent to-transparent opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-[#51a351]/10 opacity-40" />
        </div>

        {/* Floating skill badges */}
        <div className="absolute top-4 -left-4 z-10 bg-white shadow-lg rounded-xl px-4 py-2 border border-gray-100">
          <span className="text-sm font-semibold text-gray-700">React</span>
        </div>
        <div className="absolute bottom-8 -right-8 z-10 bg-white shadow-lg rounded-xl px-4 py-2 border border-gray-100">
          <span className="text-sm font-semibold text-gray-700">Design</span>
        </div>
        <div className="absolute -top-2 right-16 z-10 bg-white shadow-lg rounded-xl px-4 py-2 border border-gray-100">
          <span className="text-sm font-semibold text-gray-700">UX</span>
        </div>
      </div>
    </motion.div>
  );
});

// Scroll indicator component
const ScrollIndicator = memo(() => {
  const handleScrollToWork = () => {
    const featuredWorkSection = document.getElementById('featuredwork');
    if (featuredWorkSection) {
      // Calculate offset for fixed navigation
      const navHeight = 80;
      const elementPosition = featuredWorkSection.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navHeight;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <motion.div
      className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1, delay: 1.5 }}
    >
      <div
        className="flex flex-col items-center gap-2 text-gray-400 cursor-pointer hover:text-[#51a351] transition-colors duration-300"
        onClick={handleScrollToWork}
      >
        <span className="text-sm font-medium">Scroll to explore</span>
        <svg 
          className="w-6 h-6 hover:scale-110 transition-transform duration-300" 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </motion.div>
  );
});

// Main hero section component
export default function HeroSection() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 100]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0.7]);

  return (
    <section 
      id="home"
      className="relative min-h-screen bg-gradient-to-br from-white via-gray-50/30 to-[#f0fff4] pt-20 md:pt-24 pb-16 md:pb-20 overflow-hidden" 
      data-name="hero-section"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 -right-40 w-96 h-96 bg-gradient-to-br from-[#51a351]/10 via-[#51a351]/5 to-transparent rounded-full blur-3xl opacity-50" />
        <div className="absolute bottom-0 -left-40 w-80 h-80 bg-gradient-to-tr from-blue-500/10 via-purple-500/5 to-transparent rounded-full blur-3xl opacity-30" />
      </div>

      {/* Main content container */}
      <motion.div 
        className="section-container relative z-10"
        style={{ y, opacity }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 xl:gap-20 items-center min-h-[calc(100vh-8rem)]">
          <div className="order-2 lg:order-1">
            <HeroContent />
          </div>
          <div className="order-1 lg:order-2">
            <HeroImage />
          </div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <ScrollIndicator />
    </section>
  );
}