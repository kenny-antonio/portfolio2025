"use client";
import React, { useState, useEffect } from "react";
import { Sun, Moon, Menu, X, ChevronDown } from "lucide-react";

import About from "@/app/components/About";
import Skills from "@/app/components/Skills";
import Projects from "@/app/components/Projects";
import Contact from "@/app/components/Contact";
import Footer from "@/app/components/Footer";
import { Skill, Project } from "@/app/types/types";

// Icônes pour les compétences
import { Palette, Code, Zap } from "lucide-react";

// Données
const skillsData: Skill[] = [
  {
    name: "Frontend",
    icon: <Palette className="w-6 h-6" />,
    items: ["Next.js","React", "TypeScript", "Tailwind CSS", "HTML5", "CSS3" ],
  },
  {
    name: "Backend",
    icon: <Code className="w-6 h-6" />,
    items: ["Node.js", "Express", "Java", "PostgreSQL"],
  },
  {
    name: "Outils",
    icon: <Zap className="w-6 h-6" />,
    items: ["Git", "Docker"],
  },
];

const projectsData: Project[] = [
  {
    title: "Leadboard App",
    description: "Application de gestion de championnat pour la centrale FIFA",
    tech: ["Java", "PostgreSQL"],
    image: "/image/leadboard.jpeg",
    gradient: "from-purple-400 to-pink-400",
    link: "https://github.com/kenny-antonio/Football-centrale.git",
  },
  {
    title: "Patrimoine-économique",
    description: "Gestion de patrimoine ; simulation interface utilisateur",
    tech: ["React Vite", "Tailwind", "Express.js"],
    image: "/image/patrimoine.jpeg",
    gradient: "from-blue-400 to-cyan-400",
    link: "https://github.com/kenny-antonio/patrimoine-economique.git",
  },
  {
    title: "Tapakila",
    description: "Application pour la vente de billet",
    tech: ["Javascript", "Next.js", "React Admin", "Express.js"],
    image: "/image/ticket.jpeg",
    gradient: "from-blue-400 to-cyan-400",
    link: "https://github.com/kenny-antonio/backend-tapakila.git",
  },
];

const sections = ["hero", "about", "skills", "projects", "contact"] as const;

const Home: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);
  const [activeSection, setActiveSection] = useState<string>("hero");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
      const current = sections.find((section) => {
        const el = document.getElementById(section);
        if (!el) return false;
        const rect = el.getBoundingClientRect();
        return rect.top <= 100 && rect.bottom >= 100;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  return (
    <div
      className={
        isDarkMode
          ? "bg-slate-900 text-white transition-colors duration-500"
          : "bg-blue-50 text-blue-900 transition-colors duration-500"
      }
    >
      {/* Navbar */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrollY > 50
            ? isDarkMode
              ? "bg-slate-900/95 backdrop-blur-lg shadow-lg"
              : "bg-blue-100/95 backdrop-blur-lg shadow-lg"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-18">
          <div
            className="flex-shrink-0 cursor-pointer"
            onClick={() => scrollToSection("hero")}
          >
            <span
              className={
                isDarkMode
                  ? "text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent"
                  : "text-2xl font-bold text-blue-800"
              }
            >
              ANDRIANAVALONA KENNY ANTONIO
            </span>
          </div>

          {/* Desktop Links */}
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

          {/* Toggle + Mobile Menu */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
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

        {/* Mobile Menu */}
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

      {/* Hero Section */}
      <section
        id="hero"
        className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden px-4 pt-16"
      >
        <div className="relative z-10 text-center">
          <h3
            className={`text-6xl md:text-6xl font-bold mb-4 ${
              isDarkMode
                ? "bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent"
                : "text-blue-800"
            }`}
          >
            BIENVENUE SUR MON PORTFOLIO
          </h3>
          <p
            className={
              isDarkMode
                ? "text-purple-200 text-2xl md:text-3xl mb-8 font-light"
                : "text-blue-800 text-2xl md:text-3xl mb-8 font-light"
            }
          >
            Développeur Full-Stack
          </p>
          <button
            onClick={() => scrollToSection("projects")}
            className={`px-8 py-4 rounded-full font-semibold text-lg hover:scale-105 transition-all duration-300 ${
              isDarkMode
                ? "bg-gradient-to-r from-purple-500 to-pink-500"
                : "bg-blue-400 text-white hover:bg-blue-500"
            }`}
          >
            Découvrir mes projets
          </button>
        </div>

        <div className="absolute bottom-10 animate-bounce">
          <ChevronDown
            onClick={() => scrollToSection("about")}
            className={
              isDarkMode ? "w-8 h-8 text-purple-300" : "w-8 h-8 text-blue-800"
            }
          />
        </div>
      </section>

      {/* Sections */}
      <About isDarkMode={isDarkMode} />
      <Skills isDarkMode={isDarkMode} skills={skillsData} />
      <Projects isDarkMode={isDarkMode} projects={projectsData} />
      <Contact isDarkMode={isDarkMode} />
      <Footer isDarkMode={isDarkMode} />
    </div>
  );
};

export default Home;
