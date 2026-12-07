import { type Service } from "@/types/portfolio-types";

export const SERVICES: Service[] = [
  {
    id: 1,
    title: "Full Stack Web Development",
    description:
      "End-to-end web applications built with Java, Spring Boot, React and modern databases, designed for scalability and clean structure.",
    icon: "/assets/logos/react.svg",
    bullets: [
      "Java & Spring Boot backends paired with React frontends",
      "Responsive user interfaces with HTML, CSS and JavaScript",
      "Containerized development workflows using Docker",
    ],
  },
  {
    id: 2,
    title: "Java & Spring Boot Backend Development",
    description:
      "Structured server-side applications powered by Java and Spring Boot for reliable business logic and secure data handling.",
    icon: "/assets/logos/javascript.svg",
    bullets: [
      "Modular backend services written in Java",
      "Spring Boot application architecture and validation",
      "Maintainable, object-oriented server logic",
    ],
  },
  {
    id: 3,
    title: "REST API Development",
    description:
      "Clean, well-structured RESTful APIs built with Spring Boot or Node.js and Express.js for seamless frontend-backend communication.",
    icon: "/assets/logos/javascript.svg",
    bullets: [
      "RESTful endpoint design and backend integration",
      "Spring Boot and Node.js / Express.js services",
      "Structured JSON responses and error handling",
    ],
  },
  {
    id: 4,
    title: "React Frontend Development",
    description:
      "Interactive, responsive user interfaces built with React.js, JavaScript, HTML and CSS with a focus on clarity and usability.",
    icon: "/assets/logos/react.svg",
    bullets: [
      "Component-driven UIs using React.js",
      "Responsive layouts with HTML, CSS and JavaScript",
      "REST API integration and dynamic state updates",
    ],
  },
  {
    id: 5,
    title: "Database Integration",
    description:
      "Reliable data modeling, querying and persistence across relational and NoSQL databases using PostgreSQL and MongoDB.",
    icon: "/assets/logos/tailwindcss.svg",
    bullets: [
      "Relational schema design and queries with PostgreSQL",
      "Document-based data storage with MongoDB",
      "Backend persistence and data integrity",
    ],
  },
  {
    id: 6,
    title: "AI Integration",
    description:
      "Integrating machine learning and AI features into full stack applications for intelligent scoring, analysis and content workflows.",
    icon: "/assets/logos/javascript.svg",
    bullets: [
      "AI-assisted content generation and portfolio analysis",
      "ML-backed risk scoring and decision workflows",
      "Python and backend service integration",
    ],
  },
];
