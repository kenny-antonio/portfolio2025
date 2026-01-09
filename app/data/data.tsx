import { Project, Skill } from "../types/types";
import { Palette, Code, Zap } from "lucide-react";

export const projects: Project[] = [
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
    description:
      "Gestion de patrimoine avec interface utilisateur pour calculs",
    tech: ["React Vite", "Tailwind", "Express.js"],
    image: "/image/patrimoine.jpeg",
    gradient: "from-blue-400 to-cyan-400",
    link: "https://github.com/kenny-antonio/patrimoine-economique.git",
  },
  {
    title: "Tapakila",
    description: "Application pour la vente de billets",
    tech: ["Javascript", "Next.js", "React Admin", "Express.js"],
    image: "/image/ticket.jpeg",
    gradient: "from-blue-400 to-cyan-400",
    link: "https://github.com/kenny-antonio/backend-tapakila.git",
  },
];

export const skills: Skill[] = [
  {
    name: "Frontend",
    icon: <Palette className="w-6 h-6" />,
    items: ["React", "TypeScript", "Tailwind CSS"],
  },
  {
    name: "Backend",
    icon: <Code className="w-6 h-6" />,
    items: ["Node.js", "Express", "Java", "PostgreSQL"],
  },
  {
    name: "Outils",
    icon: <Zap className="w-6 h-6" />,
    items: ["Git", "Docker", "AWS"],
  },
];
