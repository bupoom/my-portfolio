import { useState } from "react";

import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [moblieMenuIsOpen, setMoblieMenuIsOpen] = useState<boolean>(false);

  return (
    <nav className="fixed top-0 w-full z-50 trasition-all duration-300 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px:8">
        <div className="flex justify-between items-center h-14 sm:h-16 md:h-20">
          <div className="flex items-center space-x-2">
            <div>
              <img
                src="/vite.svg"
                alt="CodeFlow"
                className="w-6 h-6 sm:w-8 sm:h-8"
              />
            </div>
            <span className="text-lg sm:text-xl font-medium">
              <span className="text-white">Code</span>
              <span className="text-blue-900">Flow</span>
            </span>
          </div>
          {/* Nav link */}
          <div className="hidden md:flex item-center space-x-6 sm:">
            <a
              href="#features"
              className="text-gray-300 hover:text-white text-sm"
            >
              Features
            </a>
            <a
              href="#pricing"
              className="text-gray-300 hover:text-white text-sm"
            >
              Pricing
            </a>
            <a
              href="#testimonials"
              className="text-gray-300 hover:text-white text-sm"
            >
              Testimonials
            </a>
          </div>
          <button
            className="md:hidden p-2 text-gray-300 hover:text-white"
            onClick={() => setMoblieMenuIsOpen((prev) => !prev)}
          >
            {moblieMenuIsOpen ? (
              <X />
            ) : (
              <Menu className="w-5 h-5 sm:w-6 sm:h-6" />
            )}
          </button>
        </div>

        {moblieMenuIsOpen && (
          <div className="md:hidden bg-slate-900/95 backdrop-blur-lg border-t border-slate-800 slide-in-from-top duration-300 rounded-3xl">
            <div className="px-4 py-6 space-y-3 sm:space-y-4">
              <a
                href="#features"
                className="block text-gray-300 hover:text-white text-sm"
                onClick={() => setMoblieMenuIsOpen(false)}
              >
                Features
              </a>
              <a
                href="#pricing"
                className="block text-gray-300 hover:text-white text-sm"
                onClick={() => setMoblieMenuIsOpen(false)}
              >
                Pricing
              </a>
              <a
                href="#testimonials"
                className="block text-gray-300 hover:text-white text-sm"
                onClick={() => setMoblieMenuIsOpen(false)}
              >
                Testimonials
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
