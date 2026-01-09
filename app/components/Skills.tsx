"use client";
import React from "react";
import { Skill } from "../types/types";

interface SkillsProps {
  isDarkMode: boolean;
  skills: Skill[];
}

const Skills: React.FC<SkillsProps> = ({ isDarkMode, skills }) => {
  return (
    <section id="skills" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2
          className={`text-5xl font-bold text-center mb-16 ${
            isDarkMode
              ? "bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent"
              : "text-blue-800"
          }`}
        >
          Compétences
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {skills.map((skill, idx) => (
            <div
              key={idx}
              className={`bg-white/5 backdrop-blur-lg rounded-2xl p-8 border ${
                isDarkMode
                  ? "border-purple-500/20 hover:border-pink-500/50"
                  : "border-blue-300/20 hover:border-blue-500"
              } transition-all duration-300 hover:scale-105 hover:shadow-2xl`}
            >
              <div className="flex items-center gap-4 mb-6">
                <div
                  className={`p-3 rounded-lg ${
                    isDarkMode
                      ? "bg-gradient-to-r from-purple-500 to-pink-500"
                      : "bg-blue-400"
                  }`}
                >
                  {skill.icon}
                </div>
                <h3
                  className={
                    isDarkMode
                      ? "text-2xl font-bold text-white"
                      : "text-2xl font-bold text-blue-800"
                  }
                >
                  {skill.name}
                </h3>
              </div>
              <ul className="space-y-2">
                {skill.items.map((item, i) => (
                  <li
                    key={i}
                    className={`flex items-center gap-2 ${
                      isDarkMode ? "text-purple-200" : "text-blue-800"
                    }`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full ${
                        isDarkMode ? "bg-pink-400" : "bg-blue-600"
                      }`}
                    ></span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
