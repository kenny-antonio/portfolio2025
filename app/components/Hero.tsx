"use client";
import React from "react";
import Image from "next/image";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Mail, ChevronDown } from "lucide-react";

interface HeroProps {
  isDarkMode: boolean;
  scrollToSection: (id: string) => void;
}

const Hero: React.FC<HeroProps> = ({ isDarkMode, scrollToSection }) => {
  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden px-4 pt-16"
    >
      <div className="relative z-10 text-center">
        <div className="mb-6 animate-bounce">
          <div
            className={`relative w-50 h-50 mx-auto rounded-full flex items-center justify-center text-4xl font-bold shadow-2xl overflow-hidden ${
              isDarkMode
                ? "bg-gradient-to-r from-purple-500 to-pink-500"
                : "bg-blue-400"
            }`}
          >
            <Image
              src="/image/photo.jpg"
              alt="photo"
              fill
              className="object-cover"
            />
          </div>
        </div>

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

        <div className="flex gap-6 justify-center mb-12">
          <a
            href="https://github.com/kenny-antonio"
            className="hover:scale-110 transition-transform duration-300"
          >
            <FaGithub
              className={
                isDarkMode
                  ? "w-8 h-8 text-purple-300 hover:text-pink-400"
                  : "w-8 h-8 text-blue-800 hover:text-blue-600"
              }
            />
          </a>
          <a
            href="#contact"
            className="hover:scale-110 transition-transform duration-300"
          >
            <FaLinkedin
              className={
                isDarkMode
                  ? "w-8 h-8 text-purple-300 hover:text-pink-400"
                  : "w-8 h-8 text-blue-800 hover:text-blue-600"
              }
            />
          </a>
          <a
            href="#contact"
            className="hover:scale-110 transition-transform duration-300"
          >
            <Mail
              className={
                isDarkMode
                  ? "w-8 h-8 text-purple-300 hover:text-pink-400"
                  : "w-8 h-8 text-blue-800 hover:text-blue-600"
              }
            />
          </a>
        </div>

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
  );
};

export default Hero;
