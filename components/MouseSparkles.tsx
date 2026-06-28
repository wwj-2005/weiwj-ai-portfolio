"use client";

import { useEffect, useRef, useState } from "react";

type Sparkle = {
  id: number;
  x: number;
  y: number;
  size: number;
};

export default function MouseSparkles() {
  const [sparkles, setSparkles] = useState<Sparkle[]>([]);
  const lastTime = useRef(0);
  const idRef = useRef(0);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isCoarse = window.matchMedia("(pointer: coarse)").matches;
    if (reduceMotion || isCoarse || window.innerWidth < 768) return;

    const handleMouseMove = (event: MouseEvent) => {
      const now = performance.now();
      if (now - lastTime.current < 90) return;
      lastTime.current = now;
      const next: Sparkle = {
        id: idRef.current++,
        x: event.clientX,
        y: event.clientY,
        size: 4 + Math.random() * 5,
      };
      setSparkles((current) => [...current.slice(-10), next]);
      window.setTimeout(() => {
        setSparkles((current) => current.filter((item) => item.id !== next.id));
      }, 760);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[3] hidden md:block">
      {sparkles.map((sparkle) => (
        <span
          key={sparkle.id}
          className="mouse-sparkle"
          style={{
            left: sparkle.x,
            top: sparkle.y,
            width: sparkle.size,
            height: sparkle.size,
          }}
        />
      ))}
    </div>
  );
}
