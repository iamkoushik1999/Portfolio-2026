"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

import { getGsap, prefersReducedMotion } from "../../lib/gsap";

export const SmoothScroll = ({ children }) => {
  const lenisRef = useRef(null);
  const pathname = usePathname();

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const { gsap, ScrollTrigger } = getGsap();
    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => 1 - Math.pow(1 - t, 3),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const onTick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    // Lenis owns scroll animation now, so hand it same-page anchor links
    // instead of letting the browser jump-scroll underneath it.
    const onAnchorClick = (event) => {
      const anchor = event.target.closest("a[href*='#']");
      if (!anchor) return;
      let url;
      try {
        url = new URL(anchor.href);
      } catch {
        return;
      }
      if (url.pathname !== window.location.pathname || !url.hash) return;
      const target = document.querySelector(url.hash);
      if (!target) return;
      event.preventDefault();
      lenis.scrollTo(target, { offset: -16, duration: 1.3 });
    };
    document.addEventListener("click", onAnchorClick);

    return () => {
      document.removeEventListener("click", onAnchorClick);
      gsap.ticker.remove(onTick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Re-sync Lenis's internal scroll position after every client-side
  // navigation (Next.js moves window.scrollY directly, which Lenis
  // doesn't know about on its own and would otherwise fight).
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;

    requestAnimationFrame(() => {
      const hash = window.location.hash;
      const target = hash ? document.querySelector(hash) : null;
      if (target) {
        lenis.scrollTo(target, { offset: -16, immediate: true });
      } else {
        lenis.scrollTo(window.scrollY, { immediate: true });
      }
    });
  }, [pathname]);

  return children;
};
