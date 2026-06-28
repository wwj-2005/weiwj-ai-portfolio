"use client";

import { useEffect } from "react";

export default function MouseGlow() {
  useEffect(() => {
    const updateGlow = (event: MouseEvent) => {
      document.documentElement.style.setProperty("--x", `${event.clientX}px`);
      document.documentElement.style.setProperty("--y", `${event.clientY}px`);
    };

    window.addEventListener("mousemove", updateGlow, { passive: true });

    return () => {
      window.removeEventListener("mousemove", updateGlow);
    };
  }, []);

  return <div className="mouse-glow" aria-hidden="true" />;
}
