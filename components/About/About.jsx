"use client";

import { useRef } from "react";
import Image from "next/image";

import styles from "./About.module.css";
import history from "../../data/history.json";
import projects from "../../data/projects.json";
import certifications from "../../data/certifications.json";
import { getAllBlogs } from "../../lib/blog";
import { getImageUrl } from "../../lib/utils";
import { useReveal } from "../../hooks/useReveal";

const STATEMENT =
  "Backend-first engineer who also ships the frontend that talks to it.";

const CAPABILITIES = [
  {
    title: "Backend Developer",
    text: "I design and build fast, reliable APIs and backend systems with Node, Express and MongoDB, taking projects from schema design through to production deployment.",
  },
  {
    title: "React Contributor",
    text: "Alongside backend work, I contribute to frontend features in React, keeping components clean, accessible and easy to maintain.",
  },
];

const yearsSince = (startDate) => {
  const start = new Date(startDate.replace(",", " 1,"));
  const years = Math.floor((Date.now() - start.getTime()) / (365.25 * 24 * 3600 * 1000));
  return Math.max(years, 1);
};

const setup = (gsap, ScrollTrigger, root) => {
  const words = root.querySelectorAll("[data-word]");
  const statement = root.querySelector("[data-statement]");
  if (words.length && statement) {
    gsap.fromTo(
      words,
      { opacity: 0.16 },
      {
        opacity: 1,
        stagger: 0.12,
        ease: "none",
        scrollTrigger: {
          trigger: statement,
          start: "top 82%",
          end: "bottom 48%",
          scrub: true,
        },
      }
    );
  }

  root.querySelectorAll("[data-count]").forEach((el) => {
    const target = Number(el.dataset.count);
    const counter = { value: 0 };
    el.textContent = "0";
    gsap.to(counter, {
      value: target,
      duration: 2,
      ease: "expo.out",
      scrollTrigger: { trigger: el, start: "top 92%", once: true },
      onUpdate: () => {
        el.textContent = String(Math.round(counter.value));
      },
    });
  });
};

export const About = () => {
  const rootRef = useRef(null);
  useReveal(rootRef, setup);

  const stats = [
    { value: yearsSince(history[history.length - 1].startDate), suffix: "+", label: "Years of professional experience" },
    { value: projects.length, suffix: "", label: "Projects built and shipped" },
    { value: certifications.length, suffix: "", label: "Certifications earned" },
    { value: getAllBlogs().length, suffix: "", label: "Technical write-ups published" },
  ];

  return (
    <section ref={rootRef} className={styles.container} id="about">
      <p className={styles.label} data-reveal>
        <span>(01)</span> About me
      </p>

      <h2 className={styles.statement} data-statement>
        {STATEMENT.split(" ").map((word, index) => (
          <span className={styles.word} data-word key={index}>
            {word}
          </span>
        ))}
      </h2>

      <div className={styles.grid}>
        <div className={styles.portrait} data-reveal>
          <Image
            src={getImageUrl("about/aboutImage.png")}
            alt="Illustration of Koushik using a laptop"
            fill
            sizes="(max-width: 960px) 90vw, 34vw"
          />
        </div>

        <ul className={styles.capabilities}>
          {CAPABILITIES.map((item, index) => (
            <li key={item.title} data-reveal>
              <span className={styles.capIndex}>0{index + 1}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
      </div>

      <dl className={styles.stats}>
        {stats.map((stat) => (
          <div className={styles.stat} key={stat.label} data-reveal>
            <dt className={styles.statValue}>
              <span data-count={stat.value}>{stat.value}</span>
              {stat.suffix}
            </dt>
            <dd className={styles.statLabel}>{stat.label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
};
