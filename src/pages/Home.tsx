import Navbar from "../components/Navbar";
import StarBackground from "../components/StarBackground";
import ThemeToggle from "../components/ThemeToggle";
import HeroSection from "../components/HeroSection";
import AboutSection from "../components/About";
import SkillsSection from "../components/SkillSection";
import ProjectSection from "../components/Project";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden transition-colors duration-300">
      {/* Theme Toggle */}
      <ThemeToggle />
      {/* Background Effect */}
      <StarBackground />
      {/* Navbar */}
      <Navbar />
      {/* Main content */}
      <main>
        {/* First Section */}
        <HeroSection />
        <AboutSection />
        <SkillsSection/>
        <ProjectSection />
      </main>
      {/* Footer */}
    </div>
  );
}
