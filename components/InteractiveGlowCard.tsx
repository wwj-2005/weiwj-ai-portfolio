"use client";

import { MouseEvent, ReactNode, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";

type InteractiveGlowCardProps = {
  children: ReactNode;
  className?: string;
  as?: "div" | "article";
};

export default function InteractiveGlowCard({
  children,
  className = "",
  as = "div",
}: InteractiveGlowCardProps) {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const Component = motion[as];

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    if (reduceMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--card-x", `${event.clientX - rect.left}px`);
    ref.current.style.setProperty("--card-y", `${event.clientY - rect.top}px`);
  };

  return (
    <Component
      ref={ref as any}
      onMouseMove={handleMouseMove}
      whileHover={reduceMotion ? undefined : { y: -6, rotateX: 2.5, rotateY: -2 }}
      transition={{ duration: 0.22 }}
      className={`interactive-glow-card ${className}`}
    >
      {children}
    </Component>
  );
}
