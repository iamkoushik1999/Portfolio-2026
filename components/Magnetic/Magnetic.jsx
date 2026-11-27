"use client";

import { useRef } from "react";

import { getGsap, isFinePointer, prefersReducedMotion } from "../../lib/gsap";

export const Magnetic = ({ children, strength = 0.35, block = false, className }) => {
  const ref = useRef(null);

  const handleMove = (event) => {
    if (!isFinePointer() || prefersReducedMotion()) return;
    const el = ref.current;
    if (!el) return;
    const { gsap } = getGsap();
    const rect = el.getBoundingClientRect();
    const relX = event.clientX - (rect.left + rect.width / 2);
    const relY = event.clientY - (rect.top + rect.height / 2);
    gsap.to(el, {
      x: relX * strength,
      y: relY * strength,
      duration: 0.5,
      ease: "power3.out",
      overwrite: "auto",
    });
  };

  const handleLeave = () => {
    const el = ref.current;
    if (!el) return;
    const { gsap } = getGsap();
    gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1, 0.4)", overwrite: "auto" });
  };

  return (
    <span
      ref={ref}
      className={className}
      style={{ display: block ? "block" : "inline-block", width: block ? "100%" : undefined }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      {children}
    </span>
  );
};
