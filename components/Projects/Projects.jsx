"use client";

import { useRef } from "react";

import styles from "./Projects.module.css";
import projects from "../../data/projects.json";
import { ProjectCard } from "./ProjectCard";
import { useReveal } from "../../hooks/useReveal";

const setup = (gsap, ScrollTrigger, root) => {
  root.querySelectorAll("[data-clip]").forEach((panel) => {
    gsap.fromTo(
      panel,
      { clipPath: "inset(9% 7% 9% 7% round 28px)" },
      {
        clipPath: "inset(0% 0% 0% 0% round 28px)",
        duration: 1.5,
        ease: "expo.out",
        scrollTrigger: { trigger: panel, start: "top 88%" },
        onComplete: () => gsap.set(panel, { clearProps: "clipPath" }),
      }
    );
  });

  root.querySelectorAll("[data-parallax]").forEach((layer) => {
    gsap.fromTo(
      layer,
      { yPercent: 5 },
      {
        yPercent: -5,
        ease: "none",
        scrollTrigger: {
          trigger: layer.parentElement,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      }
    );
  });
};

export const Projects = () => {
  const rootRef = useRef(null);
  useReveal(rootRef, setup);

  return (
    <section ref={rootRef} id="projects" className={styles.container}>
      <p className={styles.label} data-reveal>
        <span>(02)</span> Work
      </p>

      <div className={styles.head}>
        <h2 className={styles.title} data-lines>
          <span className={styles.mask}>
            <span className={styles.line} data-line>
              Selected work
            </span>
          </span>
        </h2>
        <p className={styles.count} data-reveal>
          ({String(projects.length).padStart(2, "0")})
        </p>
      </div>

      <div className={styles.grid}>
        {projects.map((project, id) => (
          <ProjectCard key={project.title} project={project} index={id} />
        ))}
      </div>

      <p className={styles.hostingNote} data-reveal>
        Demos are hosted on Render&apos;s free tier — the backend may take
        60-90s to spin up on first load.
      </p>
    </section>
  );
};
