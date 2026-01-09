"use client";
import React from "react";

interface FooterProps {
  isDarkMode: boolean;
}

const Footer: React.FC<FooterProps> = ({ isDarkMode }) => {
  return (
    <footer
      className={`py-8 text-center ${
        isDarkMode
          ? "text-purple-300 border-t border-purple-500/20"
          : "text-blue-800 border-t border-blue-300"
      }`}
    >
      <p>© 2025 Kenny Antonio. Créé avec inspiration et passion ✨</p>
    </footer>
  );
};

export default Footer;
