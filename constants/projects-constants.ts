import { type Transition } from "motion/react";
import { type Project } from "@/types/portfolio-types";

export const MY_PROJECTS: Project[] = [
  {
    id: 1,
    title: "FraudGuard",
    category: "Full Stack Development / AI",
    description:
      "A real-time fraud detection system designed to identify suspicious financial transactions through risk scoring, intelligent decision-making and machine learning integration.",
    subDescription: [
      "Real-time fraud detection system for identifying suspicious financial transactions.",
      "Implements risk scoring, intelligent decision-making and machine learning integration.",
      "Built with React, Java, Spring Boot, PostgreSQL, Python and Docker.",
    ],
    href: "",
    logo: "",
    image: "",
    accent: "from-aqua/40 to-royal/10",
    tags: [
      { id: 1, name: "React", path: "/assets/logos/react.svg" },
      { id: 2, name: "Java", path: "/assets/logos/javascript.svg" },
      { id: 3, name: "Spring Boot", path: "/assets/logos/javascript.svg" },
      { id: 4, name: "PostgreSQL", path: "/assets/logos/javascript.svg" },
      { id: 5, name: "Python", path: "/assets/logos/javascript.svg" },
      { id: 6, name: "Docker", path: "/assets/logos/javascript.svg" },
    ],
  },
  {
    id: 2,
    title: "AI-SmartFolio",
    category: "Full Stack Development / AI",
    description:
      "An AI-powered portfolio builder that enables developers to create professional portfolios using customizable templates, AI-assisted content generation and portfolio analysis.",
    subDescription: [
      "AI-powered portfolio builder for creating professional developer portfolios.",
      "Supports customizable templates, AI-assisted content generation and portfolio analysis.",
      "Built with React, Java, Spring Boot, PostgreSQL and AI integration.",
    ],
    href: "",
    logo: "",
    image: "",
    accent: "from-royal/40 to-lavender/10",
    tags: [
      { id: 1, name: "React", path: "/assets/logos/react.svg" },
      { id: 2, name: "Java", path: "/assets/logos/javascript.svg" },
      { id: 3, name: "Spring Boot", path: "/assets/logos/javascript.svg" },
      { id: 4, name: "PostgreSQL", path: "/assets/logos/javascript.svg" },
      { id: 5, name: "AI Integration", path: "/assets/logos/javascript.svg" },
    ],
  },
];

export const TILT_SPRING: Transition = { stiffness: 200, damping: 18 };

export const TILT_RANGE: { x: [number, number]; y: [number, number] } = {
  x: [10, -10],
  y: [-14, 14],
};

export const TRACK_SPRING: Transition = { stiffness: 60, damping: 20 };

export const PREVIEW_WINDOW = 1;
