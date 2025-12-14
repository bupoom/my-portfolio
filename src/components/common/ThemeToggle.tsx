import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "../../lib/util";

export default function ThemeToggle() {
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);
  const [isAnimating, setIsAnimating] = useState<boolean>(false);
  const [showIcon, setShowIcon] = useState<"moon" | "sun">("moon");

  useEffect(() => {
    const defaultTheme: string | null = localStorage.getItem("theme");
    if (defaultTheme === "dark") {
      document.documentElement.classList.add("dark");
      setIsDarkMode(true);
      setShowIcon("sun");
    }
  }, []);

  function toggleTheme() {
    if (isAnimating) return;
    setShowIcon(isDarkMode ? "moon" : "sun");
    setIsAnimating(true);
    setTimeout(() => {
      if (isDarkMode) {
        document.documentElement.classList.remove("dark");
        localStorage.setItem("theme", "light");
        setIsDarkMode(false);
      } else {
        document.documentElement.classList.add("dark");
        localStorage.setItem("theme", "dark");
        setIsDarkMode(true);
      }
    }, 400);

    setTimeout(() => {
      setIsAnimating(false);
    }, 800);
  }

  return (
    <>
      <button
        onClick={toggleTheme}
        disabled={isAnimating}
        className={cn(
          "fixed bottom-5 right-5 z-50 p-3 rounded-full transition-colors duration-300",
          "focus:outline-hidden hover:scale-110 active:scale-95",
          "disabled:cursor-not-allowed disabled:hover:scale-100",
          isDarkMode
            ? "bg-gray-800 hover:bg-yellow-200"
            : "bg-white hover:bg-gray-700"
        )}
        style={{
          boxShadow: isDarkMode
            ? "0 4px 12px rgba(0, 0, 0, 0.3)"
            : "0 4px 12px rgba(251, 191, 36, 0.3)",
        }}
      >
        <div className="relative w-6 h-6">
          <div
            className={cn(
              "absolute inset-0 flex items-center justify-center",
              isAnimating && showIcon === "sun" ? "jump-down" : "",
              isAnimating && showIcon === "moon" ? "jump-up" : ""
            )}
            style={{
              opacity:
                showIcon === "moon" && !isAnimating && showIcon === "moon"
                  ? 1
                  : 0,
            }}
          >
            <Moon className="h-6 w-6 text-blue-950 dark:text-blue-400" />
          </div>

          <div
            className={cn(
              "absolute inset-0 flex items-center justify-center",
              isAnimating && showIcon === "moon" ? "jump-down" : "",
              isAnimating && showIcon === "sun" ? "jump-up" : ""
            )}
            style={{
              opacity:
                showIcon === "sun" && (!isAnimating || isAnimating) ? 1 : 0,
            }}
          >
            <Sun className="h-6 w-6 text-yellow-500" />
          </div>
        </div>
      </button>
    </>
  );
}
