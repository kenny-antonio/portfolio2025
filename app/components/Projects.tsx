"use client";
import React from "react";
import Image from "next/image";
import { Project } from "../types/types";

interface ProjectsProps {
  isDarkMode: boolean;
  projects: Project[];
}

const Projects: React.FC<ProjectsProps> = ({ isDarkMode, projects }) => {
  return (
    <section id="projects" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2
          className={`text-5xl font-bold text-center mb-16 ${
            isDarkMode
              ? "bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent"
              : "text-blue-800"
          }`}
        >
          Projets Récents
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className={`group bg-white/5 backdrop-blur-lg rounded-2xl overflow-hidden border mb-8 ${
                isDarkMode
                  ? "border-purple-500/20 hover:border-pink-500/50"
                  : "border-blue-300/20 hover:border-blue-500"
              } transition-all duration-300 hover:scale-105 hover:shadow-2xl`}
            >
              <div className="relative h-48 w-full overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div
                  className={`absolute inset-0 flex items-center justify-center bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-60 transition-opacity duration-500`}
                ></div>
              </div>

              <div className="p-6">
                <h3
                  className={
                    isDarkMode
                      ? "text-2xl font-bold mb-3 text-white"
                      : "text-2xl font-bold mb-3 text-blue-800"
                  }
                >
                  {project.title}
                </h3>
                <p
                  className={
                    isDarkMode ? "text-purple-200 mb-4" : "text-blue-800 mb-4"
                  }
                >
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-3">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className={`px-3 py-1 rounded-full text-sm ${
                        isDarkMode ? "bg-purple-500/30" : "bg-blue-300/30"
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-block mt-3 ${
                    isDarkMode
                      ? "text-pink-400 hover:text-purple-400"
                      : "text-blue-600 hover:text-blue-800"
                  }`}
                >
                  Voir sur GitHub
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
