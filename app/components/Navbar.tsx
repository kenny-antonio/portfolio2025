"use client";
import React from "react";
import Image from "next/image";
import { Sun, Moon, Menu, X } from "lucide-react";

interface NavbarProps {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  scrollToSection: (id: string) => void;
  activeSection: string;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (value: boolean) => void;
}

const Navbar: React.FC<NavbarProps> = ({
  isDarkMode,
  toggleDarkMode,
  scrollToSection,
  activeSection,
  mobileMenuOpen,
  setMobileMenuOpen,
}) => {
  const sections = ["hero", "about", "skills", "projects", "contact"];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-18">
        {/* LOGO + NOM + PHOTO */}
        <div
          className="flex items-center gap-3 cursor-pointer"
          onClick={() => scrollToSection("hero")}
        >
          {/* Nom */}
          <span
            className={
              isDarkMode
                ? "text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent"
                : "text-2xl font-bold text-blue-800"
            }
          >
            KENNY ANTONIO
          </span>

          <div className="hidden md:block w-10 h-10 relative">
            <Image
              src="/photo.jpg"
              alt="Kenny Antonio"
              fill
              priority
              className={`rounded-full object-cover border-2 transition-transform hover:scale-110 ${
                isDarkMode ? "border-pink-400" : "border-blue-500"
              }`}
            />
          </div>
        </div>

        <div className="hidden md:flex items-center space-x-8">
          {sections.map((section) => (
            <button
              key={section}
              onClick={() => scrollToSection(section)}
              className={`capitalize transition-colors duration-300 ${
                activeSection === section
                  ? isDarkMode
                    ? "text-pink-400"
                    : "text-blue-600"
                  : isDarkMode
                  ? "text-purple-200 hover:text-pink-400"
                  : "text-blue-800 hover:text-blue-600"
              }`}
            >
              {section === "hero"
                ? "Accueil"
                : section === "about"
                ? "À propos"
                : section === "skills"
                ? "Compétences"
                : section === "projects"
                ? "Projets"
                : "Contact"}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
          >
            {isDarkMode ? (
              <Sun className="w-6 h-6 text-yellow-400" />
            ) : (
              <Moon className="w-6 h-6 text-purple-300" />
            )}
          </button>

          <div className="md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={
                isDarkMode
                  ? "text-purple-200 hover:text-pink-400"
                  : "text-blue-800 hover:text-blue-600"
              }
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          className={
            isDarkMode
              ? "md:hidden bg-slate-900/95 backdrop-blur-lg"
              : "md:hidden bg-blue-100/95 backdrop-blur-lg"
          }
        >
          <div className="px-2 pt-2 pb-3 space-y-1">
            {sections.map((section) => (
              <button
                key={section}
                onClick={() => scrollToSection(section)}
                className={`block w-full text-left px-3 py-2 rounded-md capitalize transition-colors ${
                  activeSection === section
                    ? isDarkMode
                      ? "bg-purple-500/20 text-pink-400"
                      : "bg-blue-200 text-blue-600"
                    : isDarkMode
                    ? "text-purple-200 hover:bg-purple-500/10 hover:text-pink-400"
                    : "text-blue-800 hover:bg-blue-200 hover:text-blue-600"
                }`}
              >
                {section === "hero"
                  ? "Accueil"
                  : section === "about"
                  ? "À propos"
                  : section === "skills"
                  ? "Compétences"
                  : section === "projects"
                  ? "Projets"
                  : "Contact"}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
