"use client";

import { useRef } from "react";

import styles from "./Certifications.module.css";
import certifications from "../../data/certifications.json";
import { useReveal } from "../../hooks/useReveal";

export const Certifications = () => {
  const rootRef = useRef(null);
  useReveal(rootRef);

  return (
    <section ref={rootRef} className={styles.container} id="certifications">
      <p className={styles.label} data-reveal>
        <span>(04)</span> Credentials
      </p>

      <h2 className={styles.title} data-lines>
        <span className={styles.mask}>
          <span className={styles.line} data-line>
            Certifications
          </span>
        </span>
      </h2>

      <ul className={styles.list}>
        {certifications.map((certification, id) => (
          <li key={certification.title} data-reveal>
            <a
              href={certification.link}
              className={styles.row}
              target="_blank"
              rel="noreferrer"
            >
              <span className={styles.index}>{String(id + 1).padStart(2, "0")}</span>
              <span className={styles.name}>{certification.title}</span>
              <span className={styles.issuer}>{certification.issuer}</span>
              <span className={styles.arrow} aria-hidden="true">
                ↗
              </span>
              <span className={styles.srOnly}>View certificate</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
};
