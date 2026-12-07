import {
  HERO_DESCRIPTION,
  HERO_NAME,
  HERO_ROLE,
  HERO_TAGLINE,
} from "./hero-constants";
import { CONTACT_EMAIL, MY_SOCIALS } from "./social-constants";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000"
).replace(/\/$/, "");

export const absoluteUrl = (path: string) =>
  `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;

export const SITE_NAME = `${HERO_NAME} | ${HERO_ROLE}`;

export const SITE_TITLE = `${HERO_NAME} | ${HERO_ROLE}`;

export const SITE_DESCRIPTION = HERO_DESCRIPTION;

export const SITE_TAGLINE = HERO_TAGLINE;

export const OG_IMAGE = "/og.jpg";
export const OG_IMAGE_ALT = `${HERO_NAME}, ${HERO_ROLE} portfolio`;
export const OG_LOCALE = "en_US";

export const OG_IMAGES = [
  {
    url: OG_IMAGE,
    width: 1200,
    height: 630,
    alt: OG_IMAGE_ALT,
  },
];

export const GOOGLE_SITE_VERIFICATION =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ?? "";

export const SITE_KEYWORDS = [
  HERO_NAME,
  HERO_ROLE,
  "Java Developer",
  "Spring Boot Developer",
  "Full Stack Developer",
  "React Developer",
  "REST APIs",
  "PostgreSQL",
  "MongoDB",
  "AI Integration",
  "Docker",
  "Software Developer Portfolio",
  "Java Spring Boot React",
];

export const HOME_TITLE = `${HERO_NAME} | ${HERO_ROLE}`;

export const HOME_DESCRIPTION = HERO_DESCRIPTION;

export const ADMIN_TITLE = "Contact submissions";

export const ADMIN_DESCRIPTION =
  "Private dashboard for contact form submissions. Not part of the public site.";

export const ADMIN_LOGIN_TITLE = "Sign in";

export const ADMIN_LOGIN_DESCRIPTION =
  "Sign in to the private contact submissions dashboard.";

export const SITE_SECTIONS = [
  {
    name: "Home",
    hash: "#home",
    description: `${HERO_NAME}, ${HERO_ROLE}. ${HERO_TAGLINE}`,
  },
  {
    name: "About",
    hash: "#about",
    description: `Background, technical stack and projects of ${HERO_NAME}, ${HERO_ROLE}.`,
  },
  {
    name: "Services",
    hash: "#services",
    description:
      "Full stack web applications, backend APIs and software development.",
  },
  {
    name: "Work",
    hash: "#work",
    description:
      "Featured projects including FraudGuard and AI-SmartFolio built with Java, Spring Boot, React, PostgreSQL and AI.",
  },
  {
    name: "Testimonials",
    hash: "#testimonials",
    description: `Feedback and testimonials for ${HERO_NAME}.`,
  },
  {
    name: "Contact",
    hash: "#contact",
    description: `Get in touch with ${HERO_NAME} about full stack development opportunities, internships and interesting projects.`,
  },
] as const;

export const SOCIAL_PROFILES = MY_SOCIALS.map((social) => social.href);

export const CONTACT_POINT_EMAIL = CONTACT_EMAIL;
