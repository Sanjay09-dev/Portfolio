"use client";

import { useEffect, type FC } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";

const POINTER_SPRING = { stiffness: 80, damping: 24 };

export const HeroScene: FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const smoothX = useSpring(pointerX, POINTER_SPRING);
  const smoothY = useSpring(pointerY, POINTER_SPRING);

  const parallaxX = useTransform(smoothX, [-1, 1], [-14, 14]);
  const parallaxY = useTransform(smoothY, [-1, 1], [-10, 10]);
  const tiltY = useTransform(smoothX, [-1, 1], [-4, 4]);
  const tiltX = useTransform(smoothY, [-1, 1], [4, -4]);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const handleMove = (event: PointerEvent) => {
      pointerX.set((event.clientX / window.innerWidth) * 2 - 1);
      pointerY.set((event.clientY / window.innerHeight) * 2 - 1);
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    return () => window.removeEventListener("pointermove", handleMove);
  }, [pointerX, pointerY, prefersReducedMotion]);

  return (
    <figure
      className="pointer-events-none absolute inset-0"
      style={{ width: "100vw", height: "100vh" }}
    >
      <div
        style={{ perspective: "1000px" }}
        className="pointer-events-none absolute -bottom-7 -right-12 lg:-right-16"
      >
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: -80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", damping: 30, stiffness: 120 }}
        >
          <motion.div
            style={
              prefersReducedMotion
                ? undefined
                : {
                    x: parallaxX,
                    y: parallaxY,
                    rotateX: tiltX,
                    rotateY: tiltY,
                    transformStyle: "preserve-3d",
                  }
            }
          >
            <motion.div
              animate={
                prefersReducedMotion
                  ? undefined
                  : {
                      y: [0, -14, 0, 8, 0],
                      rotate: [-1.2, 1.4, 0.4, -1.5, -1.2],
                    }
              }
              transition={
                prefersReducedMotion
                  ? undefined
                  : {
                      duration: 7,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }
              }
            >
              <Image
                src="/images/Sanjay-hero.png"
                alt="Sanjay Gurram"
                width={960}
                height={1280}
                priority
                className="h-[110vh] min-h-[640px] max-h-none w-auto object-contain select-none"
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </figure>
  );
};
