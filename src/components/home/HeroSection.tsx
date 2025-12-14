import { ArrowDown } from "lucide-react";
import { useEffect, useState } from "react";

export default function HeroSection() {
  const [alreadyScroll , setAlreadyScroll] = useState<boolean>(false); 
  
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setAlreadyScroll(true);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col item-center justify-center px-4"
    >
      <div className=" container max-w-4xl mx-auto text-center z-10 space-y-6">
          <h1 className="text-2xl md:text-6xl font-bold tracking-tight">
            <span className="opacity-0 animate-fade-in">Hello, I'm</span>
            <span className="text-primary opacity-0 animate-fade-in-delay-1">
              {" "}
              Nutraphee
            </span>
            <span className="text-gradient opacity-0 animate-fade-in-delay-2">
              {" "}
              Buakaew
            </span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-2-2xl mx-auto opacity-0 animate-fade-in-delay-3">
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Enim, aut
            ab? Deleniti explicabo architecto nobis deseborder-primary runt blanditiis suscipit
            unde! Ea nesciunt exercitationem soluta, voluptate minima rem
            aliquam nobis dignissimos dolores.
          </p>
          
          <div className="pt-4 opacity-0 animate-fade-in-delay-4">
            <a href="#projects" className="cosmic-button">
              View My Projects
            </a>
          </div>
      </div>
      <div className={`absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center animate-bounce transition-opacity duration-500 ${alreadyScroll ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
        <span className="text-sm text-muted-foreground">Scroll</span>
        <ArrowDown/>
      </div>
    </section>
  );
}
