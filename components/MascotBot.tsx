"use client";

import { motion, useReducedMotion } from "framer-motion";

export default function MascotBot() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className="mascot-bot group absolute -right-2 -top-8 hidden lg:block"
      initial={{ opacity: 0, y: 10, rotate: 4 }}
      animate={
        reduceMotion
          ? { opacity: 1, y: 0, rotate: 0 }
          : { opacity: 1, y: [0, -8, 0], rotate: [2, -2, 2] }
      }
      transition={{ duration: 4.8, repeat: reduceMotion ? 0 : Infinity, ease: "easeInOut" }}
      whileHover={reduceMotion ? undefined : { scale: 1.04, rotate: -4 }}
      aria-label="AI Resume Core Online"
    >
      <div className="mascot-bubble">AI Resume Core Online</div>
      <div className="mascot-antenna" />
      <div className="mascot-head">
        <span className="mascot-eye mascot-eye-left" />
        <span className="mascot-eye mascot-eye-right" />
        <span className="mascot-mouth" />
      </div>
      <div className="mascot-body">
        <span />
        <span />
        <span />
      </div>
    </motion.div>
  );
}
