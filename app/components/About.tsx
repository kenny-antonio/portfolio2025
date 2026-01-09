"use client";
import React from "react";
import Image from "next/image";

interface Stat {
  icon: string;
  label: string;
  value: string;
}

interface AboutProps {
  isDarkMode: boolean;
}

const About: React.FC<AboutProps> = ({ isDarkMode }) => {
  const stats: Stat[] = [
    { icon: "📁", label: "Projets réalisés", value: "5+" },
    { icon: "⏳", label: "Années d’expérience", value: "3" },
  ];

  return (
    <section
      id="about"
      className={`min-h-screen flex flex-col justify-center items-center py-20 px-4 ${
        isDarkMode ? "bg-slate-900 text-white" : "bg-blue-50 text-blue-900"
      }`}
    >
      <h2
        className={`text-5xl font-bold text-center mb-12 ${
          isDarkMode
            ? "bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent"
            : "text-blue-800"
        }`}
      >
        À propos de moi
      </h2>

      <div className="flex flex-col md:flex-row items-center gap-12 mb-16 w-full max-w-5xl">
        <div className="w-72 h-72 md:w-80 md:h-80 rounded-full overflow-hidden mx-auto md:mx-0 flex-shrink-0 bg-gray-300">
          <Image
            src="/image/photo.jpg"
            alt="Kenny Antonio"
            width={320}
            height={320}
            className="object-cover w-full h-full transition-transform duration-500 hover:scale-110"
          />
        </div>
        <p
          className={`text-xl md:ml-8 text-center md:text-left ${
            isDarkMode ? "text-purple-200" : "text-blue-800"
          }`}
        >
          Je suis étudiant en informatique, actuellement en Licence 3 (L3) à HEI
          Madagascar, passionné par le développement web et mobile. J’aime créer
          des applications modernes, apprendre de nouvelles technologies et
          contribuer à des projets stimulants. Je suis disponible pour des
          stages ou des alternances et toujours motivé pour relever de nouveaux
          défis.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 w-full max-w-4xl mt-12">
        {stats.map((stat, idx) => (
          <div
            key={idx}
            className={`flex flex-col items-center justify-center p-6 rounded-2xl border transition-all duration-300 hover:scale-105 hover:shadow-2xl ${
              isDarkMode
                ? "bg-white/5 border-purple-500/20 hover:border-pink-500/50 text-purple-200"
                : "bg-white border-blue-300 text-blue-800"
            }`}
          >
            <div className="text-4xl mb-4">{stat.icon}</div>
            <h3
              className={`text-2xl font-bold mb-2 ${
                isDarkMode ? "text-white" : "text-blue-800"
              }`}
            >
              {stat.value}
            </h3>
            <p className="text-center text-sm">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default About;
