"use client";

import { useRef, type FC } from "react";
import { motion, useInView } from "motion/react";
import { fadeInUp } from "@/animations/scroll-animations";
import { HERO_NAME, HERO_ROLE } from "@/constants/hero-constants";

export const AboutBio: FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={fadeInUp}
      transition={{ duration: 0.7 }}
      className="glass gradient-border p-8 md:p-10 lg:col-span-7"
    >
      <p className="mb-3 text-sm uppercase tracking-[0.25em] text-neutral-400">
        Who I Am
      </p>
      <h3 className="mb-4 text-2xl font-bold md:text-3xl">
        {HERO_NAME} · {HERO_ROLE}
      </h3>
      <p className="text-base leading-relaxed text-neutral-300 md:text-lg">
        I&apos;m Sanjay Gurram, a Full Stack Java Developer passionate about
        building modern, scalable and intelligent applications. I specialize in
        backend development using{" "}
        <span className="font-semibold text-white">Java and Spring Boot</span>,
        combined with{" "}
        <span className="font-semibold text-white">React</span> for building
        interactive user interfaces.
      </p>
      <p className="mt-4 leading-relaxed text-neutral-400">
        I enjoy designing REST APIs, working with databases, building complete
        web applications and exploring AI integration. I continuously improve my
        technical skills through hands-on projects and problem-solving.
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        <a href="#contact" className="btn-primary">
          <span>Start a project</span>
          <span aria-hidden>→</span>
        </a>
        <a href="#work" className="btn-ghost">
          <span>See past work</span>
        </a>
      </div>
    </motion.div>
  );
};
