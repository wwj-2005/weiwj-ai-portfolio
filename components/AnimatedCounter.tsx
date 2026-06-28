"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

type AnimatedCounterProps = {
  value: string;
  className?: string;
  duration?: number;
};

function parseValue(value: string) {
  const match = value.match(/^(\d+)(.*)$/);
  if (!match) return { target: 0, suffix: value, numeric: false };
  return {
    target: Number(match[1]),
    suffix: match[2] || "",
    numeric: true,
  };
}

export default function AnimatedCounter({
  value,
  className = "",
  duration = 900,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.65 });
  const reduceMotion = useReducedMotion();
  const { target, suffix, numeric } = parseValue(value);
  const [display, setDisplay] = useState(numeric && !reduceMotion ? "0" : value);

  useEffect(() => {
    if (!numeric || reduceMotion || !inView) {
      setDisplay(value);
      return;
    }

    let frame = 0;
    let startTime: number | null = null;

    const step = (time: number) => {
      if (startTime === null) startTime = time;
      const progress = Math.min((time - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(`${Math.round(target * eased)}${suffix}`);
      if (progress < 1) {
        frame = window.requestAnimationFrame(step);
      }
    };

    frame = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(frame);
  }, [duration, inView, numeric, reduceMotion, suffix, target, value]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}
