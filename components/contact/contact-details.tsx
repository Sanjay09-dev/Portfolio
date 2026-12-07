"use client";

import { type FC } from "react";
import { motion } from "motion/react";
import { revealProps } from "@/animations/scroll-animations";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  HERO_LOCATION,
} from "@/constants/portfolio-constants";
import { ContactInfoCard } from "./contact-info-card";

export const ContactDetails: FC = () => (
  <motion.div {...revealProps()} className="lg:col-span-5">
    <p className="text-eyebrow">Contact</p>
    <h2 className="text-heading mt-3">
      Let&apos;s <span className="text-gradient">talk</span>
    </h2>
    <p className="mt-4 leading-relaxed text-neutral-400">
      Open to full stack development opportunities, internships and interesting
      projects.
    </p>

    <div className="mt-8 space-y-4">
      <ContactInfoCard
        icon="✉"
        label="Email"
        value={CONTACT_EMAIL}
        href={`mailto:${CONTACT_EMAIL}`}
        gradient="from-coral/30 to-lavender/30"
      />
      <ContactInfoCard
        icon="☎"
        label="Phone"
        value={CONTACT_PHONE}
        href={`tel:${CONTACT_PHONE.replace(/\s+/g, "")}`}
        gradient="from-aqua/30 to-mint/30"
      />
      <ContactInfoCard
        icon="⌖"
        label="Availability"
        value={`${HERO_LOCATION} · Open to full stack opportunities`}
        gradient="from-royal/30 to-fuchsia/30"
      />
    </div>
  </motion.div>
);
