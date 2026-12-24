"use client";

import { motion, useReducedMotion } from "motion/react";
import { AngelIllustration } from "./illustrations";

export function AngelFlight() {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className="angel-flight"
      initial={false}
      animate={reduced ? undefined : { x: [-12, 0], y: [16, 0], rotate: [-5, 0] }}
      transition={{ duration: 0.65, ease: "easeOut" }}
    >
      <AngelIllustration />
    </motion.div>
  );
}
