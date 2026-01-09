import { JSX } from "react";

export interface Project {
  title: string;
  description: string;
  tech: string[];
  image: string;
  gradient: string;
  link: string;
}

export interface Skill {
  name: string;
  icon: JSX.Element;
  items: string[];
}

export interface Stat {
  label: string;
  value: string;
}
