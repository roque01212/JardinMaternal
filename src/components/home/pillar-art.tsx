"use client";

import Image, { type StaticImageData } from "next/image";
import { motion, useReducedMotion } from "motion/react";

export function PillarArt({ image }: { image: StaticImageData }) {
  const reduced = useReducedMotion();
  return (
    <motion.div className="pillar-art" aria-hidden="true"
      initial={false}
      viewport={{ once: true, amount: 0.25 }}
      whileInView={reduced ? undefined : { opacity: [0.4, 1], y: [12, 0] }}
      transition={{ duration: 0.42 }}>
      <motion.div
        whileHover={reduced ? undefined : { y: [0, -7, 0] }}
        transition={{ duration: 0.32 }}>
        <Image src={image} alt="" unoptimized />
      </motion.div>
    </motion.div>
  );
}
