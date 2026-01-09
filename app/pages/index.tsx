{/* "use client";
import React, { useState } from "react";
import About from "@/app/components/About";
import { Stat } from "@/app/types/types";

const Home: React.FC = () => {
  const [isDarkMode, setIsDarkMode] = useState(true);

  // Stats visibles
  const stats: Stat[] = [
    { label: "Projets réalisés", value: "5+" },
    { label: "Stages effectués", value: "2" },
    { label: "Année d’expérience", value: "3" },
  ];

  return (
    <div
      className={`${
        isDarkMode ? "bg-slate-900 text-white" : "bg-blue-50 text-blue-900"
      } transition-colors duration-500 min-h-screen`}
    >
      {/* Toggle Dark Mode 
      <div className="fixed top-4 right-4 z-50">
        <button
          onClick={() => setIsDarkMode(!isDarkMode)}
          className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
        >
          {isDarkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>
      </div>

      {/* About 
      <About isDarkMode={isDarkMode} stats={stats} />
    </div>
  );
};

export default Home;
*/}