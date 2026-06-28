"use client";

import {
  MouseEvent,
  ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

type Ripple = {
  id: number;
  x: number;
  y: number;
};

type MagneticButtonProps = {
  href: string;
  children: ReactNode;
  className?: string;
  target?: string;
  rel?: string;
  ariaLabel?: string;
};

export default function MagneticButton({
  href,
  children,
  className = "",
  target,
  rel,
  ariaLabel,
}: MagneticButtonProps) {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLAnchorElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 180, damping: 18, mass: 0.35 });
  const y = useSpring(rawY, { stiffness: 180, damping: 18, mass: 0.35 });
  const [ripples, setRipples] = useState<Ripple[]>([]);

  useEffect(() => {
    if (!ripples.length) return;
    const timeout = window.setTimeout(() => {
      setRipples((current) => current.slice(1));
    }, 520);
    return () => window.clearTimeout(timeout);
  }, [ripples]);

  const handleMouseMove = (event: MouseEvent<HTMLAnchorElement>) => {
    if (reduceMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = event.clientX - (rect.left + rect.width / 2);
    const offsetY = event.clientY - (rect.top + rect.height / 2);
    rawX.set(offsetX * 0.12);
    rawY.set(offsetY * 0.18);
    ref.current.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    ref.current.style.setProperty("--my", `${event.clientY - rect.top}px`);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const handlePointerDown = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setRipples((current) => [
      ...current.slice(-2),
      {
        id: Date.now(),
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
      },
    ]);
  };

  return (
    <motion.a
      ref={ref}
      href={href}
      target={target}
      rel={rel}
      aria-label={ariaLabel}
      style={reduceMotion ? undefined : { x, y }}
      whileHover={reduceMotion ? undefined : { scale: 1.018 }}
      whileTap={{ scale: 0.975 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseDown={handlePointerDown}
      className={`magnetic-button hero-action ${className}`}
    >
      <span className="relative z-10 inline-flex items-center justify-center gap-2">
        {children}
      </span>
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          className="button-ripple"
          style={{ left: ripple.x, top: ripple.y }}
        />
      ))}
    </motion.a>
  );
}
