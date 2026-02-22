import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { Home, Briefcase, User, Zap, Rocket, Mail, MessageCircle } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

/**
 * Enhanced Navigation Component - Mobile-First Design with Modern Interactions
 * 
 * Features:
 * - Reduced height and compact design
 * - Fully responsive across all screen sizes
 * - Rich animations and micro-interactions
 * - Optimized performance with proper link handling
 * - Modern glassmorphism and smooth transitions
 * - FIXED: Correct section IDs for smooth scrolling
 */

// Enhanced navigation configuration with CORRECT SECTION IDS
const NAV_CONFIG = {
  brand: {
    name: 'Hiten Saxena',
    logo: 'H',
    color: '#51a351',
    gradient: 'from-[#51a351] to-[#459745]'
  },
  items: [
    { href: '#portfolio', label: 'Work', icon: Briefcase }, // Correct ID for DiscoverWork
    { href: '#about', label: 'About', icon: User },
    { href: '#skills', label: 'Skills', icon: Zap },
    { href: '#experience', label: 'Experience', icon: Rocket },
    { href: '#contact', label: 'Contact', icon: Mail }
  ],
  cta: {
    text: 'Get In Touch',
    icon: MessageCircle,
    action: () => {
      window.open('https://wa.me/917017447769', '_blank');
    }
  }
};

// Enhanced animation configurations
const ANIMATIONS = {
  header: {
    initial: { y: -100, opacity: 0 },
    animate: { y: 0, opacity: 1 },
    transition: { duration: 0.8, ease: [0.23, 1, 0.32, 1] }
  },
  navItem: {
    initial: { opacity: 0, y: -20 },
    animate: { opacity: 1, y: 0 },
    hover: { scale: 1.05, y: -2 },
    tap: { scale: 0.95 }
  },
  logo: {
    hover: { 
      scale: 1.05, 
      rotate: [0, -5, 5, 0],
      transition: { duration: 0.3, ease: "easeInOut" }
    },
    tap: { scale: 0.95 }
  },
  mobileBackdrop: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
    transition: { duration: 0.2 }
  },
  mobileMenu: {
    initial: { opacity: 0, scale: 0.95, y: -20 },
    animate: { opacity: 1, scale: 1, y: 0 },
    exit: { opacity: 0, scale: 0.95, y: -20 },
    transition: { duration: 0.3, ease: [0.23, 1, 0.32, 1] }
  },
  menuButton: {
    hover: { scale: 1.1 },
    tap: { scale: 0.9 }
  },
  cta: {
    hover: { 
      scale: 1.05, 
      y: -2,
      boxShadow: "0 8px 25px rgba(81, 163, 81, 0.3)"
    },
    tap: { scale: 0.95 }
  }
};

// Enhanced Logo component with brand image and better animations
function Logo() {
  const scrollToHero = useCallback(() => {
    const heroSection = document.getElementById('home');
    if (heroSection) {
      // Calculate offset for fixed navigation
      const navHeight = 80;
      const elementPosition = heroSection.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navHeight;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    } else {
      // Fallback to top if hero section not found
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return (
    <motion.div 
      className="flex items-center gap-3 sm:gap-4 cursor-pointer"
      variants={ANIMATIONS.logo}
      whileHover="hover"
      whileTap="tap"
      onClick={scrollToHero}
    >
      <motion.div 
        className="relative w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-xl flex items-center justify-center shadow-lg overflow-hidden bg-white/90 backdrop-blur-sm border border-gray-200/50"
        whileHover={{ 
          scale: 1.05,
          boxShadow: "0 8px 25px rgba(81, 163, 81, 0.2)"
        }}
        transition={{ duration: 0.3 }}
      >
        <ImageWithFallback
          src="https://res.cloudinary.com/danxs1gx7/image/upload/v1751587096/logo_f6zlrp.png"
          alt="Hiten Saxena Logo"
          className="w-full h-full object-contain p-1.5 sm:p-2"
        />
        
        {/* Animated background gradient overlay */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-[#51a351]/10 via-transparent to-[#51a351]/5 rounded-xl"
          animate={{
            opacity: [0.2, 0.4, 0.2]
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </motion.div>
      
      <div className="flex flex-col">
        <span className="text-lg sm:text-xl lg:text-2xl font-semibold text-gray-900 select-none leading-tight">
          {NAV_CONFIG.brand.name}
        </span>
        <motion.div
          className="h-0.5 bg-gradient-to-r from-[#51a351] to-transparent rounded-full"
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
          transition={{ delay: 0.5, duration: 0.8, ease: "easeOut" }}
        />
      </div>
    </motion.div>
  );
}

// Enhanced mobile menu button with sophisticated animations
function MobileMenuButton({ isOpen, onClick }: { isOpen: boolean; onClick: () => void }) {
  return (
    <motion.button
      className="md:hidden relative w-10 h-10 flex items-center justify-center rounded-xl bg-gray-50/80 backdrop-blur-md border border-gray-200/50 hover:bg-gray-100/80 active:bg-gray-200/80 transition-colors duration-200 touch-manipulation shadow-sm"
      onClick={onClick}
      variants={ANIMATIONS.menuButton}
      whileHover="hover"
      whileTap="tap"
      aria-label={isOpen ? "Close menu" : "Open menu"}
      aria-expanded={isOpen}
    >
      <div className="w-5 h-4 flex flex-col justify-between">
        <motion.span
          className="block h-0.5 bg-gray-700 rounded-full origin-center"
          animate={isOpen ? { 
            rotate: 45, 
            y: 7,
            backgroundColor: "#51a351"
          } : { 
            rotate: 0, 
            y: 0,
            backgroundColor: "#374151"
          }}
          transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
        />
        <motion.span
          className="block h-0.5 bg-gray-700 rounded-full"
          animate={isOpen ? { 
            opacity: 0,
            scale: 0.8
          } : { 
            opacity: 1,
            scale: 1
          }}
          transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
        />
        <motion.span
          className="block h-0.5 bg-gray-700 rounded-full origin-center"
          animate={isOpen ? { 
            rotate: -45, 
            y: -7,
            backgroundColor: "#51a351"
          } : { 
            rotate: 0, 
            y: 0,
            backgroundColor: "#374151"
          }}
          transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
        />
      </div>
      
      {/* Ripple effect */}
      <motion.div
        className="absolute inset-0 rounded-xl bg-[#51a351]"
        initial={{ scale: 0, opacity: 0 }}
        animate={isOpen ? { scale: 1, opacity: 0.1 } : { scale: 0, opacity: 0 }}
        transition={{ duration: 0.3 }}
      />
    </motion.button>
  );
}

// Enhanced navigation link with better interactions and FIXED SCROLLING
function NavLink({ 
  href, 
  children, 
  icon: IconComponent,
  onClick, 
  className = "",
  isMobile = false
}: { 
  href: string; 
  children: React.ReactNode;
  icon?: React.ComponentType<any>;
  onClick?: () => void;
  className?: string;
  isMobile?: boolean;
}) {
  const [isActive, setIsActive] = useState(false);

  const handleClick = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    setIsActive(true);
    
    // Handle section scrolling
    const element = document.querySelector(href);
    if (element) {
      // Calculate offset for fixed navigation
      const navHeight = 80; // Approximate navigation height
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navHeight;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      onClick?.();
    } else {
      console.warn(`Section with selector "${href}" not found`);
    }
    
    // Reset active state after scroll
    setTimeout(() => setIsActive(false), 1000);
  }, [href, onClick]);

  return (
    <motion.a
      href={href}
      onClick={handleClick}
      className={`
        relative flex items-center gap-2 text-gray-700 hover:text-[#51a351] active:text-[#459745] 
        font-medium transition-colors duration-200 rounded-lg hover:bg-gray-50/50 
        active:bg-gray-100/50 touch-manipulation group
        ${isMobile ? 'w-full py-3 px-4' : 'py-2 px-3'}
        ${className}
      `}
      variants={ANIMATIONS.navItem}
      whileHover="hover"
      whileTap="tap"
      initial="initial"
      animate="animate"
    >
      {IconComponent && (
        <motion.span 
          className="text-base opacity-70 group-hover:opacity-100 transition-opacity duration-200"
          animate={isActive ? { scale: [1, 1.3, 1] } : {}}
          transition={{ duration: 0.3 }}
        >
          <IconComponent size={18} />
        </motion.span>
      )}
      <span className="relative">
        {children}
        {/* Active indicator */}
        <motion.div
          className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-[#51a351] to-[#459745] rounded-full"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: isActive ? 1 : 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        />
      </span>
    </motion.a>
  );
}

// Enhanced desktop navigation with staggered animations
function DesktopNavigation() {
  return (
    <nav className="hidden md:flex items-center space-x-1" role="navigation">
      {NAV_CONFIG.items.map((item, index) => (
        <motion.div
          key={item.href}
          initial={ANIMATIONS.navItem.initial}
          animate={ANIMATIONS.navItem.animate}
          transition={{ 
            duration: 0.4,
            delay: index * 0.1,
            ease: [0.23, 1, 0.32, 1]
          }}
        >
          <NavLink href={item.href} icon={item.icon}>
            {item.label}
          </NavLink>
        </motion.div>
      ))}
    </nav>
  );
}

// Enhanced mobile navigation with full-screen coverage and improved animations
function MobileNavigation({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  // Enhanced escape key and body scroll handling
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence mode="wait">
      {isOpen && (
        <>
          {/* Enhanced backdrop with sophisticated glassmorphism */}
          <motion.div
            className="fixed inset-0 z-40 md:hidden"
            variants={ANIMATIONS.mobileBackdrop}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            {/* Multi-layered glass background */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/95 via-white/90 to-white/95" />
            <div className="absolute inset-0 bg-gradient-to-tr from-[#51a351]/8 via-transparent to-blue-500/6" />
            <div 
              className="absolute inset-0 backdrop-blur-xl"
              style={{
                backdropFilter: 'blur(24px) saturate(180%)',
                WebkitBackdropFilter: 'blur(24px) saturate(180%)'
              }}
            />
            {/* Subtle texture overlay */}
            <div 
              className="absolute inset-0 opacity-30"
              style={{
                backgroundImage: 'radial-gradient(circle at 25% 25%, rgba(81, 163, 81, 0.1) 0%, transparent 50%), radial-gradient(circle at 75% 75%, rgba(59, 130, 246, 0.1) 0%, transparent 50%)',
                backgroundSize: '200px 200px'
              }}
            />
          </motion.div>

          {/* Full-screen mobile menu content */}
          <motion.div
            className="fixed inset-0 z-50 md:hidden flex flex-col"
            variants={ANIMATIONS.mobileMenu}
            initial="initial"
            animate="animate"
            exit="exit"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
          >
            {/* Close button area with glass effect */}
            <div className="flex justify-end p-4">
              <motion.button
                className="w-12 h-12 flex items-center justify-center rounded-xl bg-white/70 backdrop-blur-md border border-white/20 hover:bg-white/80 hover:border-white/30 transition-all duration-200 shadow-lg"
                onClick={onClose}
                whileHover={{ scale: 1.05, rotate: 90 }}
                whileTap={{ scale: 0.95 }}
                aria-label="Close menu"
                style={{
                  backdropFilter: 'blur(12px) saturate(150%)',
                  WebkitBackdropFilter: 'blur(12px) saturate(150%)'
                }}
              >
                <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </motion.button>
            </div>

            {/* Navigation content centered */}
            <div className="flex-1 flex flex-col justify-center px-6 relative">
              {/* Enhanced glass navigation container */}
              <motion.div 
                className="relative bg-white/60 backdrop-blur-lg rounded-3xl border border-white/30 shadow-2xl p-8 mx-2"
                style={{
                  backdropFilter: 'blur(20px) saturate(180%)',
                  WebkitBackdropFilter: 'blur(20px) saturate(180%)',
                  background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.7) 0%, rgba(255, 255, 255, 0.5) 100%)'
                }}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.1, duration: 0.3 }}
              >
                {/* Decorative background elements */}
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden rounded-3xl pointer-events-none">
                  <div className="absolute -top-24 -right-24 w-48 h-48 bg-gradient-to-br from-[#51a351]/20 to-transparent rounded-full blur-2xl" />
                  <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-gradient-to-tr from-blue-500/15 to-transparent rounded-full blur-2xl" />
                </div>
              
                <nav className="relative space-y-3 z-10" role="navigation">
                  {NAV_CONFIG.items.map((item, index) => {
                    const IconComponent = item.icon;
                    return (
                      <motion.div
                        key={item.href}
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ 
                          duration: 0.4, 
                          delay: index * 0.1 + 0.2,
                          ease: [0.23, 1, 0.32, 1]
                        }}
                      >
                        <motion.a
                          href={item.href}
                          onClick={(e) => {
                            e.preventDefault();
                            const element = document.querySelector(item.href);
                            if (element) {
                              const navHeight = 80;
                              const elementPosition = element.getBoundingClientRect().top;
                              const offsetPosition = elementPosition + window.pageYOffset - navHeight;
                              window.scrollTo({
                                top: offsetPosition,
                                behavior: 'smooth'
                              });
                            }
                            onClose();
                          }}
                          className="flex items-center gap-6 w-full py-5 px-6 text-gray-700 hover:text-[#51a351] rounded-2xl font-medium text-xl transition-all duration-300 group relative overflow-hidden bg-white/40 backdrop-blur-sm border border-white/20 hover:bg-white/60 hover:border-white/40 shadow-lg hover:shadow-xl"
                          style={{
                            backdropFilter: 'blur(8px) saturate(120%)',
                            WebkitBackdropFilter: 'blur(8px) saturate(120%)'
                          }}
                          whileHover={{ 
                            scale: 1.02, 
                            y: -2,
                            boxShadow: "0 12px 32px rgba(81, 163, 81, 0.15)"
                          }}
                          whileTap={{ scale: 0.98 }}
                        >
                          {/* Hover gradient overlay */}
                          <motion.div
                            className="absolute inset-0 bg-gradient-to-r from-[#51a351]/0 via-[#51a351]/5 to-[#51a351]/0"
                            initial={{ x: "-100%" }}
                            whileHover={{ x: "100%" }}
                            transition={{ duration: 0.6, ease: "easeInOut" }}
                          />
                          
                          <motion.div
                            className="flex items-center justify-center w-14 h-14 rounded-xl bg-white/60 backdrop-blur-sm border border-white/30 group-hover:bg-[#51a351]/10 group-hover:border-[#51a351]/20 transition-all duration-300 shadow-md relative z-10"
                            style={{
                              backdropFilter: 'blur(8px)',
                              WebkitBackdropFilter: 'blur(8px)'
                            }}
                            whileHover={{ rotate: 5, scale: 1.1 }}
                          >
                            <IconComponent size={24} className="text-gray-600 group-hover:text-[#51a351] transition-colors duration-300" />
                          </motion.div>
                          <span className="text-2xl font-semibold relative z-10">{item.label}</span>
                        </motion.a>
                      </motion.div>
                    );
                  })}
                
                  {/* Enhanced mobile CTA button with glass effect */}
                  <motion.div 
                    className="mt-8 pt-6 border-t border-white/20"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7, duration: 0.4 }}
                  >
                    <motion.button
                      className="w-full bg-gradient-to-r from-[#51a351] to-[#459745] hover:from-[#459745] hover:to-[#3d8a3d] text-white py-5 px-6 rounded-2xl font-semibold text-xl transition-all duration-300 touch-manipulation shadow-2xl hover:shadow-3xl flex items-center justify-center gap-4 relative overflow-hidden border border-white/20"
                      style={{
                        backdropFilter: 'blur(8px)',
                        WebkitBackdropFilter: 'blur(8px)',
                        boxShadow: '0 20px 40px rgba(81, 163, 81, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.2)'
                      }}
                      whileHover={{ 
                        scale: 1.02, 
                        y: -3,
                        boxShadow: "0 25px 50px rgba(81, 163, 81, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.3)"
                      }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => {
                        NAV_CONFIG.cta.action();
                        onClose();
                      }}
                    >
                      {/* Animated shine effect */}
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                        animate={{ x: ["-100%", "100%"] }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          repeatDelay: 2,
                          ease: "easeInOut"
                        }}
                      />
                      
                      <motion.div
                        whileHover={{ rotate: 10, scale: 1.1 }}
                        className="flex items-center relative z-10"
                      >
                        <NAV_CONFIG.cta.icon size={28} />
                      </motion.div>
                      <span className="relative z-10">{NAV_CONFIG.cta.text}</span>
                    </motion.button>
                  </motion.div>
                </nav>
              </motion.div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

// Enhanced CTA button with gradient and animations
function CTAButton() {
  const IconComponent = NAV_CONFIG.cta.icon;
  
  return (
    <motion.button
      className="hidden md:inline-flex items-center gap-2 bg-gradient-to-r from-[#51a351] to-[#459745] hover:from-[#459745] hover:to-[#3d8a3d] text-white px-5 lg:px-6 py-3 rounded-lg font-medium text-sm lg:text-base transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#51a351] focus:ring-offset-2 shadow-lg touch-manipulation relative overflow-hidden"
      variants={ANIMATIONS.cta}
      whileHover="hover"
      whileTap="tap"
      onClick={NAV_CONFIG.cta.action}
      aria-label={NAV_CONFIG.cta.text}
    >
      {/* Animated background shine */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
        animate={{
          x: ["-100%", "100%"]
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          repeatDelay: 3,
          ease: "easeInOut"
        }}
      />
      
      <motion.span 
        className="flex items-center"
        animate={{ rotate: [0, 5, -5, 0] }}
        transition={{ duration: 2, repeat: Infinity, repeatDelay: 4 }}
      >
        <IconComponent size={18} />
      </motion.span>
      <span className="hidden lg:inline relative z-10">{NAV_CONFIG.cta.text}</span>
      <span className="lg:hidden relative z-10">Chat</span>
    </motion.button>
  );
}

// Main enhanced navigation component
export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();
  
  // Enhanced scroll-based opacity and blur
  const headerOpacity = useTransform(scrollY, [0, 100], [0.95, 1]);
  const headerBlur = useTransform(scrollY, [0, 100], [8, 16]);

  // Optimized scroll detection with throttling
  useEffect(() => {
    let timeoutId: NodeJS.Timeout;
    
    const handleScroll = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        setIsScrolled(window.scrollY > 10);
      }, 16); // 60fps throttling
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(timeoutId);
    };
  }, []);

  // Close mobile menu on route change or window resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768 && isOpen) {
        setIsOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isOpen]);

  // Auto-close menu on scroll
  useEffect(() => {
    if (isOpen) {
      const handleScroll = () => setIsOpen(false);
      window.addEventListener('scroll', handleScroll, { passive: true });
      return () => window.removeEventListener('scroll', handleScroll);
    }
  }, [isOpen]);

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200/50' 
          : 'bg-white/90 backdrop-blur-sm'
      }`}
      style={{ 
        backgroundColor: isScrolled ? 'rgba(255, 255, 255, 0.95)' : 'rgba(255, 255, 255, 0.90)',
        backdropFilter: `blur(${isScrolled ? '16px' : '8px'})`
      }}
      variants={ANIMATIONS.header}
      initial="initial"
      animate="animate"
      role="banner"
    >
      <div className="section-container">
        <div className="flex items-center justify-between py-3">
          {/* Enhanced Logo */}
          <Logo />
          
          {/* Desktop Navigation */}
          <DesktopNavigation />
          
          {/* Enhanced Actions */}
          <div className="flex items-center gap-3">
            <CTAButton />
            <MobileMenuButton 
              isOpen={isOpen} 
              onClick={() => setIsOpen(!isOpen)} 
            />
          </div>
        </div>
      </div>
      
      {/* Enhanced Mobile Navigation */}
      <MobileNavigation isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </motion.header>
  );
}