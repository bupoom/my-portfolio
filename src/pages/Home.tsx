import Navbar from "../components/home/Navbar";
import StarBackground from "../components/common/StarBackground";
import ThemeToggle from "../components/common/ThemeToggle";
import HeroSection from "../components/home/HeroSection";
import AboutSection from "../components/home/About";
import SkillsSection from "../components/home/SkillSection";
import ProjectSection from "../components/home/Project";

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
