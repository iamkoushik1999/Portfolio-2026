"use client";

import { useEffect } from "react";

import { getGsap, prefersReducedMotion } from "../lib/gsap";

/*
  Shared scroll choreography for a section:
  - [data-reveal]  fades/rises into view
  - [data-lines]   children marked [data-line] slide up out of a mask, staggered
  - `extra`        optional section-specific setup (pass a module-level function)
*/
export const useReveal = (ref, extra) => {
  useEffect(() => {
    const root = ref.current;
    if (!root || prefersReducedMotion()) return;

    const { gsap, ScrollTrigger } = getGsap();
    const ctx = gsap.context(() => {
      gsap.utils.toArray("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 48,
          duration: 1.1,
          ease: "expo.out",
          scrollTrigger: { trigger: el, start: "top 90%" },
        });
      });

      gsap.utils.toArray("[data-lines]").forEach((block) => {
        const lines = block.querySelectorAll("[data-line]");
        gsap.from(lines, {
          yPercent: 115,
          duration: 1.2,
          ease: "expo.out",
          stagger: 0.09,
          scrollTrigger: { trigger: block, start: "top 92%" },
        });
      });

      if (extra) extra(gsap, ScrollTrigger, root);
    }, root);

    return () => ctx.revert();
  }, [ref, extra]);
};
