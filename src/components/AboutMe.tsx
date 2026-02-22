import { ImageWithFallback } from './figma/ImageWithFallback';
import imgFractal from "figma:asset/5e94a45b4a2a4c7ce80ee2d3e6b11fa6b0a3d4e2.png";

// Simple stat card without heavy animations
function StatCard({ value, label }: { value: string; label: string }) {
  return (
    <div className="text-center p-4 md:p-6 rounded-xl bg-white/80 backdrop-blur-sm border border-white/30 shadow-sm hover:shadow-lg transition-all duration-300">
      <div className="text-2xl md:text-3xl lg:text-4xl font-bold text-[#51a351] mb-2">
        {value}
      </div>
      <div className="text-sm md:text-base text-gray-600 font-medium">{label}</div>
    </div>
  );
}

// Simple skill badge without complex animations
function SkillBadge({ skill }: { skill: string }) {
  return (
    <span className="inline-flex items-center px-3 py-2 bg-white/90 text-gray-700 text-sm font-medium rounded-full shadow-sm border border-gray-100/50 hover:shadow-md hover:bg-white hover:border-[#51a351]/20 transition-all duration-300 cursor-default">
      {skill}
    </span>
  );
}

// Enhanced social links with updated URLs and bigger design
function SocialLinks() {
  const socialLinks = [
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/hitensaxena/',
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
        </svg>
      )
    },
    {
      name: 'GitHub',
      url: 'https://github.com/hitensaxena',
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
        </svg>
      )
    },
    {
      name: 'Instagram',
      url: 'https://www.instagram.com/hitencreates21/',
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12.017 0C8.396 0 7.989.016 6.756.072 5.526.127 4.7.338 3.984.64 3.23.965 2.573 1.423 1.918 2.078.262 3.733-.195 4.389-.52 5.144-.822 5.859-1.033 6.685-1.087 7.915-1.144 9.148-1.16 9.555-1.16 12.017c0 2.464.016 2.869.072 4.104.054 1.23.265 2.055.568 2.771.324.754.782 1.411 1.437 2.066.655.654 1.312 1.113 2.066 1.437.716.303 1.541.514 2.771.568 1.235.056 1.64.072 4.104.072 2.464 0 2.869-.016 4.104-.072 1.23-.054 2.055-.265 2.771-.568.754-.324 1.411-.782 2.066-1.437.654-.655 1.113-1.312 1.437-2.066.303-.716.514-1.541.568-2.771.056-1.235.072-1.64.072-4.104 0-2.464-.016-2.869-.072-4.104-.054-1.23-.265-2.055-.568-2.771-.324-.754-.782-1.411-1.437-2.066C20.522 1.013 19.865.555 19.111.231c-.716-.303-1.541-.514-2.771-.568C15.105.016 14.7 0 12.017 0zM12.017 2.171c2.407 0 2.69.01 3.637.052.877.04 1.354.187 1.67.311.42.163.719.358 1.035.673.315.315.51.615.673 1.035.124.316.271.793.311 1.67.043.947.052 1.23.052 3.637s-.01 2.69-.052 3.637c-.04.877-.187 1.354-.311 1.67-.163.42-.358.719-.673 1.035-.315.315-.615.51-1.035.673-.316.124-.793.271-1.67.311-.947.043-1.23.052-3.637.052s-2.69-.01-3.637-.052c-.877-.04-1.354-.187-1.67-.311-.42-.163-.719-.358-1.035-.673-.315-.315-.51-.615-.673-1.035-.124-.316-.271-.793-.311-1.67-.043-.947-.052-1.23-.052-3.637s.01-2.69.052-3.637c.04-.877.187-1.354.311-1.67.163-.42.358-.719.673-1.035.315-.315.615-.51 1.035-.673.316-.124.793-.271 1.67-.311.947-.043 1.23-.052 3.637-.052z"/>
          <path d="M12.017 15.833c-2.108 0-3.816-1.708-3.816-3.816 0-2.108 1.708-3.816 3.816-3.816 2.108 0 3.816 1.708 3.816 3.816 0 2.108-1.708 3.816-3.816 3.816zM12.017 6.34c-3.137 0-5.677 2.54-5.677 5.677s2.54 5.677 5.677 5.677 5.677-2.54 5.677-5.677-2.54-5.677-5.677-5.677zM19.83 6.08c0 .732-.594 1.326-1.326 1.326-.732 0-1.326-.594-1.326-1.326 0-.732.594-1.326 1.326-1.326.732 0 1.326.594 1.326 1.326z"/>
        </svg>
      )
    },
    {
      name: 'YouTube',
      url: 'https://www.youtube.com/@hitensaxena6783',
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
        </svg>
      )
    },
    {
      name: 'Medium',
      url: 'https://medium.com/@developerhiten',
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z"/>
        </svg>
      )
    }
  ];

  return (
    <div className="flex items-center gap-6">
      <span className="text-lg font-semibold text-gray-700">Follow me:</span>
      <div className="flex items-center gap-4">
        {socialLinks.map((link) => (
          <a
            key={link.name}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center w-12 h-12 rounded-xl bg-white/80 text-gray-600 hover:text-[#51a351] hover:bg-white shadow-sm hover:shadow-lg transition-all duration-300 hover:scale-110"
            aria-label={`Follow on ${link.name}`}
          >
            {link.icon}
          </a>
        ))}
      </div>
    </div>
  );
}

// Simplified profile image without heavy animations
function ProfileImage() {
  return (
    <div className="relative order-1 lg:order-2">
      <div className="relative group">
        {/* Background decoration */}
        <div className="absolute -inset-4 bg-gradient-to-br from-[#51a351]/20 via-[#51a351]/10 to-transparent rounded-[2.5rem] blur-2xl" />
        
        {/* Main image container */}
        <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-br from-gray-100 to-gray-200 hover:shadow-3xl transition-all duration-500">
          <div className="aspect-[4/5] relative hover:scale-105 transition-transform duration-500">
            <ImageWithFallback
              src="https://i.ibb.co/HLL1ms3c/Snapchat-1912541496.jpg"
              alt="Hiten Saxena - Product Designer & Frontend Developer"
              className="w-full h-full object-cover object-center"
            />
          </div>
          
          {/* Interactive gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#51a351]/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </div>
        
        {/* Decorative elements - simplified */}
        <div className="absolute -bottom-6 -right-6 w-28 h-28 opacity-60 hidden lg:block hover:rotate-12 hover:scale-110 transition-transform duration-500">
          <div
            className="w-full h-full bg-center bg-contain bg-no-repeat"
            style={{ backgroundImage: `url('${imgFractal}')` }}
          />
        </div>
        
        {/* Simplified floating badge */}
        <div className="absolute -top-4 -left-4 bg-white/95 backdrop-blur-sm rounded-2xl p-4 shadow-xl border border-white/50 hover:-translate-y-2 hover:rotate-1 hover:scale-105 transition-all duration-300">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 bg-green-400 rounded-full shadow-lg" />
            <span className="text-sm font-medium text-gray-700">Available for projects</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// Simplified profile content
function ProfileContent() {
  const topSkills = [
    "Product Design", "UX Research", "Frontend Development", 
    "Design Systems", "React", "TypeScript", "AI Integration"
  ];

  const handleDownloadResume = () => {
    window.open('https://drive.google.com/file/d/1rs4Ijx2W40B2K95RhE47cWpy8XjMkQ4z/view?usp=sharing', '_blank');
  };

  const handleGetInTouch = () => {
    window.open('https://wa.me/917017447769', '_blank');
  };

  return (
    <div className="space-y-8 lg:space-y-10 order-2 lg:order-1">
      {/* Header */}
      <div className="space-y-6">
        <div className="space-y-4">
          <h3 className="text-2xl md:text-3xl lg:text-4xl font-semibold text-gray-900 hover:scale-[1.01] transition-transform duration-300">
            Hiten Saxena
          </h3>
          <p className="text-lg md:text-xl text-[#51a351] font-medium">
            Product Designer & Frontend Developer
          </p>
        </div>
        
        {/* Description */}
        <div className="space-y-4 text-base md:text-lg text-gray-600 leading-relaxed">
          <p>
            With over 6 years of experience in product design and development, 
            I specialize in creating user-centered digital experiences that 
            bridge the gap between functionality and aesthetic appeal.
          </p>
          
          <p>
            My approach combines deep user research, strategic thinking, and 
            technical implementation to deliver products that not only look 
            great but also solve real problems for users and businesses.
          </p>
          
          <p>
            I'm passionate about leveraging AI and automation to enhance 
            design workflows and create more intelligent, personalized 
            user experiences.
          </p>
        </div>
      </div>
      
      {/* Skills section - simplified */}
      <div className="space-y-5">
        <h4 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
          <span className="w-1 h-6 bg-[#51a351] rounded-full" />
          Top Skills
        </h4>
        <div className="flex flex-wrap gap-3">
          {topSkills.map((skill) => (
            <SkillBadge key={skill} skill={skill} />
          ))}
        </div>
      </div>
      
      {/* Stats - simplified */}
      <div className="grid grid-cols-3 gap-4 md:gap-6 py-6">
        <StatCard value="6+" label="Years Experience" />
        <StatCard value="50+" label="Projects Completed" />
        <StatCard value="4" label="Companies" />
      </div>
      
      {/* CTA Buttons - enhanced with priority change */}
      <div className="space-y-6 pt-6">
        <div className="flex flex-col sm:flex-row gap-4 w-full">
          {/* Primary Button - Get In Touch */}
          <button 
            onClick={handleGetInTouch}
            className="group inline-flex items-center justify-center gap-3 bg-[#51a351] text-white px-6 sm:px-8 py-4 sm:py-5 rounded-xl font-semibold text-base sm:text-lg hover:bg-[#459945] transition-all duration-300 hover:shadow-xl hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-[#51a351] focus:ring-offset-2 flex-1 sm:flex-none min-w-0"
          >
            <svg 
              className="w-6 h-6 sm:w-7 sm:h-7 group-hover:scale-110 transition-transform duration-300 flex-shrink-0" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
            <span className="hidden xs:inline sm:inline">Get In Touch</span>
            <span className="xs:hidden sm:hidden">Contact</span>
          </button>
          
          {/* Secondary Button - Download Resume */}
          <button
            onClick={handleDownloadResume}
            className="group inline-flex items-center justify-center gap-3 bg-white/90 text-gray-700 px-6 sm:px-8 py-4 sm:py-5 rounded-xl font-medium text-base sm:text-lg border-2 border-gray-300/60 hover:bg-white hover:border-[#51a351]/40 hover:text-[#51a351] transition-all duration-300 hover:shadow-lg backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-[#51a351] focus:ring-offset-2 flex-1 sm:flex-none min-w-0"
          >
            <svg 
              className="w-6 h-6 sm:w-7 sm:h-7 group-hover:rotate-12 group-hover:scale-110 transition-transform duration-300 flex-shrink-0" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <span className="hidden xs:inline sm:inline">Download Resume</span>
            <span className="xs:hidden sm:hidden">Resume</span>
          </button>
        </div>
        
        {/* Social Links */}
        <SocialLinks />
      </div>
    </div>
  );
}

export default function AboutMe() {
  return (
    <section 
      id="about" 
      className="relative bg-gradient-to-br from-gray-50 via-white to-gray-50/50 section-spacing overflow-hidden" 
      data-name="about-me"
    >
      {/* Simplified background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#51a351]/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
      </div>

      <div className="section-container relative">
        <div className="space-y-12 lg:space-y-16">
          {/* Section Header - simplified */}
          <div className="text-center space-y-6">
            <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-semibold text-gray-900 leading-tight hover:scale-[1.01] transition-transform duration-300">
              About{" "}
              <span className="text-[#51a351] relative">
                Me
                <div className="absolute -bottom-2 left-0 w-full h-1 bg-[#51a351]/30 rounded-full" />
              </span>
            </h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Passionate about creating meaningful digital experiences through design and technology
            </p>
          </div>
          
          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            <ProfileContent />
            <ProfileImage />
          </div>
        </div>
      </div>
    </section>
  );
}