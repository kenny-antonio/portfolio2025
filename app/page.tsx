"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import {
  Sun,
  Moon,
  Menu,
  X,
  ChevronDown,
  Palette,
  Code,
  Zap,
} from "lucide-react";
import { motion } from "framer-motion";

import About from "@/app/components/About";
import Skills from "@/app/components/Skills";
import Projects from "@/app/components/Projects";
import Contact from "@/app/components/Contact";
import Footer from "@/app/components/Footer";
import { Skill, Project } from "@/app/types/types";

const skillsData: Skill[] = [
  {
    name: "Frontend",
    icon: <Palette className="w-6 h-6" />,
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "HTML5", "CSS3"],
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
  const [activeSection, setActiveSection] = useState("hero");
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
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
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
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrollY > 50
            ? isDarkMode
              ? "bg-slate-900/95 backdrop-blur-lg shadow-lg"
              : "bg-blue-100/95 backdrop-blur-lg shadow-lg"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-12 md:h-16 py-1 md:py-3">
          {/* Logo / Nom */}
          <div
            className="flex items-center gap-2 md:gap-3 cursor-pointer"
            onClick={() => scrollToSection("hero")}
          >
            <div className="hidden sm:block w-8 h-8 md:w-10 md:h-10 relative">
              <Image
                src="/image/photo.jpeg"
                alt="Kenny Antonio"
                fill
                priority
                className={`rounded-full object-cover border-2 ${
                  isDarkMode ? "border-pink-400" : "border-blue-500"
                }`}
              />
            </div>
            <span
              className={`font-bold text-[clamp(1rem,4vw,1.5rem)] sm:text-[clamp(1.2rem,4vw,1.8rem)] md:text-[clamp(1.5rem,2vw,2rem)] ${
                isDarkMode
                  ? "bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent"
                  : "text-blue-800"
              }`}
            >
              KENNY ANTONIO
            </span>
          </div>

          {/* Menu Desktop */}
          <div className="hidden md:flex items-center space-x-6">
            {sections.map((section) => (
              <button
                key={section}
                onClick={() => scrollToSection(section)}
                className={`capitalize transition-colors duration-300 text-sm md:text-base ${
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

          {/* Bouton Dark Mode + Menu Mobile */}
          <div className="flex items-center gap-2 md:gap-3">
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-1 md:p-2 rounded-full bg-white/10 hover:bg-white/20 flex-shrink-0"
            >
              {isDarkMode ? (
                <Sun className="w-5 h-5 md:w-6 md:h-6 text-yellow-400" />
              ) : (
                <Moon className="w-5 h-5 md:w-6 md:h-6 text-purple-300" />
              )}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 flex-shrink-0"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 text-white" />
              ) : (
                <Menu className="w-6 h-6 text-white" />
              )}
            </button>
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
                  className={`block w-full text-left px-3 py-2 rounded-md capitalize text-sm transition-colors ${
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

      <section
        id="hero"
        className="min-h-screen flex flex-col items-center justify-center px-4 pt-20 md:pt-24 relative"
      >
        <motion.h3
          className={`font-bold mb-4 text-center ${
            isDarkMode
              ? "bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent"
              : "text-blue-800"
          } text-[clamp(1.5rem,5vw,3rem)] sm:text-[clamp(2rem,6vw,3.5rem)] md:text-[clamp(2.5rem,3vw,5rem)]`}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          BONJOUR, JE SUIS
        </motion.h3>

        <motion.h3
          className={`font-bold mb-4 flex flex-wrap justify-center gap-0.5 sm:gap-1 md:gap-1 text-center ${
            isDarkMode
              ? "bg-gradient-to-r from-indigo-600 via-purple-500 to-pink-500 bg-clip-text text-transparent"
              : "text-blue-800"
          } text-[clamp(2rem,6vw,3rem)] sm:text-[clamp(2.5rem,5vw,4rem)] md:text-[clamp(3rem,3vw,5rem)]`}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{ visible: { transition: { staggerChildren: 0.05 } } }}
        >
          {"ANDRIANAVALONA KENNY ANTONIO".split("").map((letter, i) => (
            <motion.span
              key={i}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
            >
              {letter === " " ? "\u00A0" : letter}
            </motion.span>
          ))}
        </motion.h3>

        <p className="text-[clamp(1rem,4vw,1.5rem)] sm:text-[clamp(1.2rem,3vw,1.75rem)] md:text-[clamp(1.5rem,2vw,2rem)] mb-8 font-light text-center">
          Développeur Full-Stack
        </p>

        <button
          onClick={() => scrollToSection("projects")}
          className="px-6 py-2 md:px-8 md:py-3 rounded-full font-semibold text-lg bg-gradient-to-r from-purple-500 to-pink-500 hover:scale-105 transition"
        >
          Découvrir mes projets
        </button>

        <div className="absolute bottom-10 animate-bounce">
          <ChevronDown
            onClick={() => scrollToSection("about")}
            className="w-8 h-8 text-purple-300"
          />
        </div>
      </section>

      <About isDarkMode={isDarkMode} />
      <Skills isDarkMode={isDarkMode} skills={skillsData} />
      <Projects isDarkMode={isDarkMode} projects={projectsData} />
      <Contact isDarkMode={isDarkMode} />
      <Footer isDarkMode={isDarkMode} />
    </div>
  );
};

export default Home;
