"use client";

import { useEffect, useRef } from "react";

import styles from "./Certifications.module.css";
import certifications from "../../data/certifications.json";
import { getGsap, prefersReducedMotion } from "../../lib/gsap";

export const Certifications = () => {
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
        scrollTrigger: { trigger: root, start: "top 80%" },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} className={styles.container} id="certifications">
      <p className={styles.eyebrow} data-reveal>
        <span className={styles.eyebrowIndex}>03</span> Credentials
      </p>
      <h2 className={styles.title} data-reveal>
        Certifications
      </h2>

      <ul className={styles.certifications}>
        {certifications.map((certification, id) => (
          <li className={styles.ticket} key={id} data-reveal>
            <div className={styles.ticketMain}>
              <h3>{certification.title}</h3>
              <p>{certification.issuer}</p>
            </div>
            <div className={styles.perforation} aria-hidden="true" />
            <a href={certification.link} className={styles.link} target="_blank" rel="noreferrer">
              View
              <br />
              Certificate
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
};
