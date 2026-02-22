import { motion } from 'framer-motion';

/**
 * Footer Component - Minimal Pastel Design
 * 
 * Short, clean footer with pastel green gradients and glass effect social buttons
 * Mobile-first approach with essential content only
 */

// Footer configuration
const FOOTER_CONFIG = {
  brand: {
    name: 'Hiten Saxena',
    year: new Date().getFullYear()
  },
  content: {
    title: 'Let\'s Connect',
    description: "Available for collaboration and exciting opportunities."
  }
};

// Social links configuration
const SOCIAL_LINKS = [
  {
    href: "https://www.linkedin.com/in/hitensaxena/",
    ariaLabel: "Connect on LinkedIn",
    label: "LinkedIn",
    icon: 'linkedin'
  },
  {
    href: "mailto:hitensaxena@protonmail.com",
    ariaLabel: "Send an Email",
    label: "Email",
    icon: 'email'
  },
  {
    href: "https://wa.me/917017447769",
    ariaLabel: "Chat on WhatsApp",
    label: "WhatsApp",
    icon: 'whatsapp'
  },
  {
    href: "https://dribbble.com/hiten-saxena",
    ariaLabel: "View Dribbble Portfolio",
    label: "Dribbble",
    icon: 'dribbble'
  },
  {
    href: "https://github.com/hitensaxena",
    ariaLabel: "Check GitHub Profile",
    label: "GitHub",
    icon: 'github'
  },
  {
    href: "https://codepen.io/devhiten",
    ariaLabel: "Explore CodePen",
    label: "CodePen",
    icon: 'codepen'
  },
  {
    href: "https://www.instagram.com/hitencreates21/",
    ariaLabel: "Follow on Instagram",
    label: "Instagram",
    icon: 'instagram'
  },
  {
    href: "https://www.youtube.com/@hitensaxena6783",
    ariaLabel: "Subscribe on YouTube",
    label: "YouTube",
    icon: 'youtube'
  },
  {
    href: "https://medium.com/@developerhiten",
    ariaLabel: "Read on Medium",
    label: "Medium",
    icon: 'medium'
  }
];

// Animation configurations
const ANIMATIONS = {
  container: {
    initial: { opacity: 0, y: 50 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: "easeOut" }
  },
  header: {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay: 0.3 }
  },
  title: {
    initial: { opacity: 0, scale: 0.9 },
    animate: { opacity: 1, scale: 1 },
    transition: { duration: 0.7, delay: 0.4 }
  },
  description: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    transition: { duration: 0.6, delay: 0.6 }
  },
  socialGrid: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    transition: { duration: 0.6, delay: 0.5 }
  },
  socialLink: (index: number) => ({
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { 
      duration: 0.5, 
      delay: 0.6 + index * 0.1,
      type: "spring",
      stiffness: 300,
      damping: 20
    }
  }),
  ctaButton: {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay: 1.2 }
  },
  copyright: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    transition: { duration: 0.6, delay: 1.5 }
  }
};

// Icon components with compact sizing
const IconComponents = {
  linkedin: () => (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  ),
  email: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  ),
  whatsapp: () => (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
    </svg>
  ),
  dribbble: () => (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path fillRule="evenodd" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10c5.51 0 10-4.48 10-10S17.51 2 12 2zm6.605 4.61a8.502 8.502 0 011.93 5.314c-.281-.054-3.101-.629-5.943-.271-.065-.141-.12-.293-.184-.445a25.416 25.416 0 00-.564-1.236c3.145-1.28 4.577-3.124 4.761-3.362zM12 3.475c2.17 0 4.154.813 5.662 2.148-.152.216-1.443 1.941-4.48 3.08-1.399-2.57-2.95-4.675-3.189-5A8.687 8.687 0 0112 3.475zm-3.633.803a53.896 53.896 0 013.167 4.935c-3.992 1.063-7.517 1.04-7.896 1.04a8.581 8.581 0 014.729-5.975zM3.453 12.01v-.26c.37.01 4.512.065 8.775-1.215.25.477.477.965.694 1.453-.109.033-.228.065-.336.098-4.404 1.42-6.747 5.303-6.942 5.629a8.522 8.522 0 01-2.19-5.705zM12 20.547a8.482 8.482 0 01-5.239-1.8c.152-.315 1.888-3.656 6.703-5.337.022-.01.033-.01.054-.022a35.318 35.318 0 011.823 6.475 8.4 8.4 0 01-3.341.684zm4.761-1.465c-.086-.52-.542-3.015-1.659-6.084 2.679-.423 5.022.271 5.314.369a8.468 8.468 0 01-3.655 5.715z" clipRule="evenodd" />
    </svg>
  ),
  github: () => (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
    </svg>
  ),
  codepen: () => (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M22.016 8.84c-.002-.013-.005-.025-.007-.037l-.01-.035c-.003-.013-.007-.025-.011-.037-.005-.013-.009-.026-.015-.038-.005-.013-.011-.025-.017-.037-.006-.013-.012-.025-.019-.037-.007-.012-.014-.024-.021-.036-.008-.012-.015-.024-.024-.035-.008-.012-.017-.023-.026-.034-.009-.012-.018-.023-.028-.033-.009-.011-.019-.022-.029-.033-.01-.01-.02-.021-.031-.031-.01-.011-.021-.021-.032-.032-.011-.01-.022-.02-.033-.029-.012-.01-.023-.019-.035-.028-.011-.009-.023-.018-.035-.027-.012-.009-.024-.017-.036-.025-.013-.008-.025-.016-.038-.023-.013-.008-.026-.015-.039-.022-.013-.007-.026-.014-.039-.021-.013-.007-.027-.013-.04-.019-.014-.006-.027-.012-.041-.018-.014-.006-.028-.011-.042-.016-.014-.005-.029-.01-.043-.015-.015-.005-.029-.009-.044-.013-.015-.004-.03-.008-.045-.011-.016-.003-.031-.006-.047-.009-.016-.002-.032-.004-.048-.006-.016-.001-.032-.002-.049-.003C23.985 8.075 23.992 8.075 24 8.075s.015 0 .016.765c-.017.001-.033.002-.049.003-.016.002-.032.004-.048.006-.016.003-.031.006-.047.009-.015.003-.03.007-.045.011-.015.004-.029.008-.044.013-.015.005-.029.01-.043.015-.014.005-.028.01-.042.016-.014.006-.027.012-.041.018-.013.006-.027.012-.04.019-.013.007-.026.014-.039.021-.013.007-.026.014-.039.022-.013.007-.025.015-.038.023-.012.008-.024.016-.036.025-.012.009-.023.018-.035.027-.012.009-.023.018-.035.028-.011.009-.022.019-.033.029-.011.011-.021.021-.032.032-.01.01-.021.02-.031.031-.01.01-.02.021-.029.033-.009.01-.019.021-.028.033-.009.011-.017.022-.026.034-.008.011-.016.023-.024.035-.007.012-.014.024-.021.036-.006.012-.013.024-.019.037-.006.012-.012.024-.017.037-.006.012-.01.025-.015.038-.004.012-.008.024-.011.037l-.01.035c-.002.012-.005.024-.007.037-.002.013-.003.025-.004.037v6.326c.001.012.002.024.004.037.002.012.005.025.007.037l.01.035c.003.012.007.025.011.037.005.013.009.026.015.038.005.012.011.025.017.037.006.012.013.025.019.037.007.012.014.024.021.036.008.012.015.024.024.035.009.012.017.023.026.034.009.011.019.022.028.033.01.011.019.022.029.033.01.01.021.021.031.031.011.011.021.021.032.032.011.01.022.02.033.029.012.01.023.019.035.028.012.009.023.018.035.027.012.009.024.017.036.025.013.008.025.016.038.023.013.008.026.015.039.022.013.007.026.014.039.021.013.007.027.013.04.019.014.006.027.012.041.018.014.006.028.011.042.016.014.005.029.01.043.015.015.005.029.009.044.013.015.004.03.008.045.011.016.003.031.006.047.009.016.002.032.004.048.006.016.001.032.002.049.003.015 0 .031 0 .016-.765 0 .765-.015 0-.016-.765zm-1.265 3.152l-2.917 1.954-2.604-1.74.009-3.463L18.751 12zm-4.517-2.207L13.619 8.24c-.009.002-.018.004-.027.007l-1.18.393v2.304zM18.246 7.32l-5.069 3.378L8.109 7.32c.005-.006.01-.013.016-.019.006-.006.013-.011.019-.016l4.856-3.236L18.246 7.32zM11.982 7.68L9.368 9.785 9.377 6.322l1.18-.393c.009-.003.018-.005.027-.007l1.618 1.545-.22.213zm-3.348 1.066L5.717 7.32 5.734 7.301l4.856 3.236c.006.005.013.01.019.016.006.006.011.013.016.019l-2.135 2.457-5.069-3.378zM5.234 9.757l2.917 1.954-.009 3.463-2.604-1.74L5.234 9.757zm3.513 6.646l2.604 1.74L8.738 16.68l-.009-3.463 2.917-1.954 2.604 1.74-.009 3.463-2.917 1.954z" />
    </svg>
  ),
  instagram: () => (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12.017 0C8.396 0 7.989.016 6.756.072 5.526.127 4.7.338 3.984.64 3.23.965 2.573 1.423 1.918 2.078.262 3.733-.195 4.389-.52 5.144-.822 5.859-1.033 6.685-1.087 7.915-1.144 9.148-1.16 9.555-1.16 12.017c0 2.464.016 2.869.072 4.104.054 1.23.265 2.055.568 2.771.324.754.782 1.411 1.437 2.066.655.654 1.312 1.113 2.066 1.437.716.303 1.541.514 2.771.568 1.235.056 1.64.072 4.104.072 2.464 0 2.869-.016 4.104-.072 1.23-.054 2.055-.265 2.771-.568.754-.324 1.411-.782 2.066-1.437.654-.655 1.113-1.312 1.437-2.066.303-.716.514-1.541.568-2.771.056-1.235.072-1.64.072-4.104 0-2.464-.016-2.869-.072-4.104-.054-1.23-.265-2.055-.568-2.771-.324-.754-.782-1.411-1.437-2.066C20.522 1.013 19.865.555 19.111.231c-.716-.303-1.541-.514-2.771-.568C15.105.016 14.7 0 12.017 0zM12.017 2.171c2.407 0 2.69.01 3.637.052.877.04 1.354.187 1.67.311.42.163.719.358 1.035.673.315.315.51.615.673 1.035.124.316.271.793.311 1.67.043.947.052 1.23.052 3.637s-.01 2.69-.052 3.637c-.04.877-.187 1.354-.311 1.67-.163.42-.358.719-.673 1.035-.315.315-.615.51-1.035.673-.316.124-.793.271-1.67.311-.947.043-1.23.052-3.637.052s-2.69-.01-3.637-.052c-.877-.04-1.354-.187-1.67-.311-.42-.163-.719-.358-1.035-.673-.315-.315-.51-.615-.673-1.035-.124-.316-.271-.793-.311-1.67-.043-.947-.052-1.23-.052-3.637s.01-2.69.052-3.637c.04-.877.187-1.354.311-1.67.163-.42.358-.719.673-1.035.315-.315.615-.51 1.035-.673.316-.124.793-.271 1.67-.311.947-.043 1.23-.052 3.637-.052z"/>
      <path d="M12.017 15.833c-2.108 0-3.816-1.708-3.816-3.816 0-2.108 1.708-3.816 3.816-3.816 2.108 0 3.816 1.708 3.816 3.816 0 2.108-1.708 3.816-3.816 3.816zM12.017 6.34c-3.137 0-5.677 2.54-5.677 5.677s2.54 5.677 5.677 5.677 5.677-2.54 5.677-5.677-2.54-5.677-5.677-5.677zM19.83 6.08c0 .732-.594 1.326-1.326 1.326-.732 0-1.326-.594-1.326-1.326 0-.732.594-1.326 1.326-1.326.732 0 1.326.594 1.326 1.326z"/>
    </svg>
  ),
  youtube: () => (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
    </svg>
  ),
  medium: () => (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z"/>
    </svg>
  ),
  messageCircle: () => (
    <svg className="w-6 h-6 sm:w-7 sm:h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
    </svg>
  )
};

// Glass effect social link component with pastel styling
function SocialLink({ href, ariaLabel, children, index, label }: {
  href: string;
  ariaLabel: string;
  children: React.ReactNode;
  index: number;
  label: string;
}) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      className="group relative bg-white/30 backdrop-blur-md hover:bg-white/50 active:bg-white/60 rounded-2xl border border-white/40 hover:border-white/60 p-3 sm:p-4 cursor-pointer transition-all duration-300 flex flex-col items-center gap-2 min-w-[70px] sm:min-w-[80px] text-center touch-manipulation shadow-lg hover:shadow-xl"
      initial={ANIMATIONS.socialLink(index).initial}
      animate={ANIMATIONS.socialLink(index).animate}
      transition={ANIMATIONS.socialLink(index).transition}
      whileHover={{ 
        y: -3, 
        scale: 1.05,
        boxShadow: "0px 12px 30px 0px rgba(81, 163, 81, 0.2)"
      }}
      whileTap={{ scale: 0.95 }}
    >
      {/* Glass shine effect */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/30 via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      
      <motion.div 
        className="relative z-10 text-[#51a351] group-hover:text-[#459945] transition-colors duration-200"
        whileHover={{ scale: 1.1, rotate: 5 }}
      >
        {children}
      </motion.div>
      <span className="relative z-10 text-[#51a351] text-xs sm:text-sm font-medium opacity-80 group-hover:opacity-100 transition-opacity duration-200">
        {label}
      </span>
    </motion.a>
  );
}

// Compact header section  
function HeaderSection() {
  return (
    <motion.div 
      className="text-center space-y-2 sm:space-y-3"
      initial={ANIMATIONS.header.initial}
      animate={ANIMATIONS.header.animate}
      transition={ANIMATIONS.header.transition}
    >
      <motion.h2 
        className="text-xl sm:text-2xl md:text-3xl font-semibold text-[#51a351] leading-tight"
        initial={ANIMATIONS.title.initial}
        animate={ANIMATIONS.title.animate}
        transition={ANIMATIONS.title.transition}
      >
        {FOOTER_CONFIG.content.title}
      </motion.h2>
      <motion.p
        className="text-sm sm:text-base text-[#51a351]/70 max-w-md mx-auto"
        initial={ANIMATIONS.description.initial}
        animate={ANIMATIONS.description.animate}
        transition={ANIMATIONS.description.transition}
      >
        {FOOTER_CONFIG.content.description}
      </motion.p>
    </motion.div>
  );
}

// Compact social links section with mobile-friendly grid
function SocialLinksSection() {
  return (
    <div className="w-full">
      <motion.div 
        className="flex flex-wrap justify-center gap-3 sm:gap-4 max-w-lg mx-auto"
        initial={ANIMATIONS.socialGrid.initial}
        animate={ANIMATIONS.socialGrid.animate}
        transition={ANIMATIONS.socialGrid.transition}
      >
        {SOCIAL_LINKS.map((link, index) => {
          const IconComponent = IconComponents[link.icon as keyof typeof IconComponents];
          return (
            <SocialLink 
              key={`${link.label}-${index}`}
              href={link.href}
              ariaLabel={link.ariaLabel}
              index={index}
              label={link.label}
            >
              <IconComponent />
            </SocialLink>
          );
        })}
      </motion.div>
    </div>
  );
}

// Removed Get In Touch button as requested

// Removed background pattern component as it's now handled inline

// Copyright section with pastel styling
function CopyrightSection() {
  return (
    <motion.div
      className="text-center pt-4 sm:pt-6 border-t border-[#51a351]/20"
      initial={ANIMATIONS.copyright.initial}
      animate={ANIMATIONS.copyright.animate}
      transition={ANIMATIONS.copyright.transition}
    >
      <p className="text-[#51a351]/70 text-xs sm:text-sm px-4 sm:px-0">
        © {FOOTER_CONFIG.brand.year} {FOOTER_CONFIG.brand.name}. All rights reserved.
      </p>
    </motion.div>
  );
}

// Main footer component with pastel gradient design
export default function Footer() {
  return (
    <footer data-name="footer" id="contact">
      <motion.div
        className="bg-gradient-to-br from-green-100 via-emerald-50 to-teal-100 relative w-full overflow-hidden"
        initial={ANIMATIONS.container.initial}
        animate={ANIMATIONS.container.animate}
        transition={ANIMATIONS.container.transition}
      >
        {/* Subtle gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#51a351]/20 via-[#51a351]/10 to-emerald-400/15" />
        
        {/* Content */}
        <div className="relative z-10 px-4 sm:px-6 py-8 sm:py-10">
          <div className="max-w-4xl mx-auto space-y-6 sm:space-y-8">
            {/* Header section */}
            <HeaderSection />
            
            {/* Social links section */}
            <SocialLinksSection />
            
            {/* Copyright section */}
            <CopyrightSection />
          </div>
        </div>
      </motion.div>
    </footer>
  );
}