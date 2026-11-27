"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

import styles from "./Hero.module.css";
import { getImageUrl } from "../../lib/utils";
import { getGsap, prefersReducedMotion } from "../../lib/gsap";

export const Hero = () => {
  const rootRef = useRef(null);
  const sceneRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const { gsap, ScrollTrigger } = getGsap();
    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) {
        gsap.set("[data-reveal]", { opacity: 1, y: 0, x: 0 });
        gsap.set(sceneRef.current, { opacity: 1, rotateY: 0, z: 0, scale: 1 });
        return;
      }

      const startScrollParallax = () => {
        if (!sceneRef.current) return;
        gsap.to(sceneRef.current, {
          rotateY: 10,
          rotateX: -4,
          z: -60,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      };

      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        onComplete: startScrollParallax,
      });
      tl.from("[data-reveal='badge']", { opacity: 0, y: 14, duration: 0.6 })
        .from(
          "[data-reveal='line']",
          { opacity: 0, y: "100%", duration: 0.85, stagger: 0.08 },
          "-=0.25"
        )
        .from("[data-reveal='desc']", { opacity: 0, y: 16, duration: 0.6 }, "-=0.35")
        .from(
          "[data-reveal='actions'] > *",
          { opacity: 0, y: 16, duration: 0.5, stagger: 0.1 },
          "-=0.4"
        )
        .from(
          sceneRef.current,
          {
            opacity: 0,
            rotateY: -26,
            z: -160,
            scale: 0.88,
            duration: 1.1,
            ease: "power4.out",
            clearProps: "transform,opacity",
          },
          "-=1"
        );
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} className={styles.container}>
      <div className={styles.topBlur} />
      <div className={styles.bottomBlur} />

      <div className={styles.content}>
        <span data-reveal="badge" className={styles.badge}>
          <span className={styles.badgeDot} />
          Available for new opportunities
        </span>

        <h1 className={styles.title}>
          <span className={styles.lineClip}>
            <span data-reveal="line" className={styles.line}>
              Hi, I&apos;m Koushik
            </span>
          </span>
          <span className={styles.lineClip}>
            <span data-reveal="line" className={`${styles.line} ${styles.titleAccent}`}>
              Full Stack Developer
            </span>
          </span>
        </h1>

        <p data-reveal="desc" className={styles.description}>
          I build fast, reliable web apps with React, Node, Express and MongoDB.
          Currently sharpening backend systems and API design in production.
          Reach out if you&apos;d like to work together!
        </p>

        <div data-reveal="actions" className={styles.actions}>
          <span className={styles.actionItem}>
            <a href="mailto:iamkoushik1999@gmail.com" className={styles.contactBtn}>
              Contact Me
            </a>
          </span>
          <span className={styles.actionItem}>
            <a href="#projects" className={styles.secondaryBtn}>
              View Work
            </a>
          </span>
        </div>
      </div>

      <div className={styles.stage}>
        <div ref={sceneRef} className={styles.scene}>
          <div className={styles.frame} />
          <div className={styles.imageGlow} />
          <div className={styles.imageWrap}>
            <Image
              src={getImageUrl("hero/heroImage.png")}
              alt="Illustration of Koushik working on a laptop"
              className={styles.heroImg}
              fill
              sizes="(max-width: 480px) 82vw, (max-width: 830px) 68vw, 46vw"
              priority
            />
          </div>
          <div className={styles.statChip}>
            <span className={styles.statDot} />
            backend-first · production-ready
          </div>
        </div>
      </div>

      <a href="#about" className={styles.scrollCue} aria-label="Scroll to About section">
        <span />
      </a>
    </section>
  );
};
