import Navigation from "./components/Navigation";
import HeroSection from "./components/HeroSection";
import FeaturedWork from "./components/FeaturedWork";
import DiscoverWork from "./components/DiscoverWork";
import AboutMe from "./components/AboutMe";
import Skills from "./components/Skills";
import WorkExperience from "./components/WorkExperience";
import Footer from "./components/Footer";
import PerformanceMonitor from "./components/PerformanceMonitor";

/**
 * Main Application Component
 * 
 * Optimized for performance with direct imports and simplified structure.
 * All components are loaded immediately for better user experience and
 * to avoid loading state complexity.
 */
export default function App() {
  return (
    <div className="main-layout">
      {/* Performance monitoring in development only */}
      {process.env.NODE_ENV === 'development' && <PerformanceMonitor />}
      
      {/* Fixed Navigation */}
      <Navigation />
      
      {/* Main Content Area */}
      <main className="content-wrapper">
        {/* Hero Section - Above the fold */}
        <HeroSection />
        
        {/* Featured Work Section */}
        <FeaturedWork />
        
        {/* Portfolio Discovery Section */}
        <DiscoverWork />
        
        {/* About Me Section */}
        <AboutMe />
        
        {/* Skills Section */}
        <Skills />
        
        {/* Work Experience Section */}
        <WorkExperience />
        
        {/* Footer Section */}
        <Footer />
      </main>
    </div>
  );
}