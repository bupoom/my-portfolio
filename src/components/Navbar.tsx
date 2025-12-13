import { useEffect, useState } from "react";
import { cn } from "../lib/util";
import { Menu, X } from "lucide-react";

const navItem = [
  { name: "Home", href: "home" },
  { name: "About", href: "about" },
  { name: "Skills", href: "skills" },
  { name: "Projects", href: "projects" },
  { name: "Contact", href: "contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(true);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.screenY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed w-full z-40 transition-all duration-300",
        isScrolled ? "py-3 bg-background/80 backdrop-blur-md shadow-xs" : "py-5"
      )}
    >
      <div className="container flex justify-between items-center">
        <a className="text-xl font-bold text-primary flex items-center">
          <div className="relative z-10 text-glow transition-colors duration-300">
            <span className="text-foreground">NUTRAPHEE</span>
            {"   "}BUAKAEW
          </div>
        </a>
        {/* desktop nav */}
        <div className="hidden md:flex space-x-8">
          {navItem.map(({ name, href }) => {
            return (
              <a
                key={href + "-key-home"}
                href={"#"+href}
                className="text-foreground/80 hover:text-primary transition-colors duration-300"
              >
                {name}
              </a>
            );
          })}
        </div>
        <button
          className="md:hidden p-2 text-foreground z-50"
          onClick={() => setIsMenuOpen((prev) => !prev)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      {isMenuOpen && (
        <div
          className={cn(
            "fixed inset-0 bg-background/95 z-40 backdrop-blur-md",
						"flex flex-col items-center justify-center",
						"transition-all duration-300 md:hidden"
					)}
        >
          <div className="px-4 py-6 space-y-3 sm:space-y-4">
            {navItem.map(({ name, href }) => {
              return (
                <a
                  key={href + "-key-home"}
                  href={"#"+href}
                  className="block text-forground/80 hover:text-primary transition-colors duration-300"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {name}
                </a>
              );
            })}
          </div>
        </div>
      )}
    </nav>
  );
}
