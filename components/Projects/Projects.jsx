"use client";

import { useEffect, useRef } from "react";

import styles from "./Projects.module.css";
import projects from "../../data/projects.json";
import { ProjectCard } from "./ProjectCard";
import { getGsap, prefersReducedMotion } from "../../lib/gsap";

export const Projects = () => {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      gsap.from("[data-reveal]", {
        opacity: 0,
        y: 28,
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.1,
        scrollTrigger: { trigger: root, start: "top 82%" },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} id="projects" className={styles.container}>
      <p className={styles.eyebrow} data-reveal>
        <span className={styles.eyebrowIndex}>04</span> Portfolio
      </p>
      <h2 className={styles.title} data-reveal>
        Personal Projects
      </h2>

      <div className={styles.projects}>
        {projects.map((project, id) => (
          <ProjectCard key={id} project={project} index={id} />
        ))}
      </div>

      <p className={styles.hostingNote} data-reveal>
        Demos are hosted on Render&apos;s free tier — the backend may take
        60-90s to spin up on first load.
      </p>
    </section>
  );
};
