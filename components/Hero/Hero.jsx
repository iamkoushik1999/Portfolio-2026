"use client";

import { useRef } from "react";
import Image from "next/image";

import styles from "./Hero.module.css";
import projects from "../../data/projects.json";
import skills from "../../data/skills.json";
import history from "../../data/history.json";
import { getImageUrl } from "../../lib/utils";
import { useReveal } from "../../hooks/useReveal";
import { RollText } from "../RollText/RollText";

const TITLE_LINES = ["Dependable web", "products, built", "end to end."];
const current = history[0];
const featured = projects[0];

export const Hero = ({ photo = null }) => {
  const rootRef = useRef(null);
  useReveal(rootRef);

  return (
    <section ref={rootRef} className={styles.container}>
      <p className={styles.status} data-reveal>
        <span className={styles.statusDot} />
        Available for new opportunities
      </p>

      <div className={photo ? styles.headRow : undefined}>
        <h1 className={styles.title} data-lines>
          {TITLE_LINES.map((line) => (
            <span className={styles.mask} key={line}>
              <span className={styles.line} data-line>
                {line}
              </span>
            </span>
          ))}
        </h1>

        {photo && (
          <div className={styles.photo} data-reveal>
            <Image
              src={photo}
              alt="Koushik Dutta looking out over tea-covered hills"
              fill
              sizes="(max-width: 960px) 70vw, 26vw"
              priority
            />
          </div>
        )}
      </div>

      <div className={styles.row}>
        <div className={styles.intro} data-reveal>
          <p>
            I&apos;m Koushik, a Full Stack Developer. I build fast, reliable
            web apps with React, Node, Express and MongoDB, and I&apos;m
            currently sharpening backend systems and API design in production.
          </p>
          <div className={styles.actions}>
            <a
              href="mailto:iamkoushik1999@gmail.com"
              className={styles.primary}
              data-track="email-click"
              data-track-location="hero"
            >
              <RollText>Get in touch</RollText>
            </a>
            <a
              href="#projects"
              className={styles.secondary}
              data-track="view-work-click"
              data-track-location="hero"
            >
              <RollText>View work</RollText>
            </a>
            <a
              href="/Koushik-Dutta-CV.pdf"
              download
              className={styles.secondary}
              data-track="cv-download"
              data-track-location="hero"
            >
              <RollText>Download CV ↓</RollText>
            </a>
          </div>
        </div>

        <a href="#projects" className={styles.thumb} data-reveal>
          <span className={styles.thumbImage}>
            <Image
              src={getImageUrl(featured.imageSrc)}
              alt={`Preview of ${featured.title}`}
              fill
              sizes="(max-width: 960px) 90vw, 30vw"
              priority
            />
          </span>
          <span className={styles.thumbLabel}>
            See selected work <span aria-hidden="true">↓</span>
          </span>
        </a>
      </div>

      <dl className={styles.meta} data-reveal>
        <div>
          <dt>Role</dt>
          <dd>
            {current.role}, {current.organisation}
          </dd>
        </div>
        <div>
          <dt>Based in</dt>
          <dd>Kolkata, India</dd>
        </div>
        <div>
          <dt>Open to</dt>
          <dd>Remote, relocation and full-time roles</dd>
        </div>
        <div>
          <dt>Stack</dt>
          <dd>{skills.map((skill) => skill.title).join(", ")}</dd>
        </div>
      </dl>
    </section>
  );
};
