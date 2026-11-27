"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

import styles from "./Experience.module.css";
import skills from "../../data/skills.json";
import history from "../../data/history.json";
import { getImageUrl } from "../../lib/utils";
import { getGsap, prefersReducedMotion } from "../../lib/gsap";

export const Experience = () => {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      gsap.from("[data-reveal]", {
        opacity: 0,
        y: 32,
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.1,
        scrollTrigger: { trigger: root, start: "top 78%" },
      });

      gsap.utils.toArray("[data-timeline-line]").forEach((line) => {
        gsap.fromTo(
          line,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            transformOrigin: "top",
            scrollTrigger: {
              trigger: line,
              start: "top 85%",
              end: "bottom 60%",
              scrub: true,
            },
          }
        );
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} className={styles.container} id="experience">
      <p className={styles.eyebrow} data-reveal>
        <span className={styles.eyebrowIndex}>02</span> Experience
      </p>
      <h2 className={styles.title} data-reveal>
        Skills &amp; Work History
      </h2>

      <div className={styles.marqueeWrap} data-reveal>
        <div className={styles.marqueeRow}>
          {[...skills, ...skills].map((skill, id) => (
            <div className={styles.skill} key={id}>
              <Image
                className={styles.skillImageContainer}
                src={getImageUrl(skill.imageSrc)}
                alt={skill.title}
                width={36}
                height={36}
              />
              <p>{skill.title}</p>
            </div>
          ))}
        </div>
        <div className={`${styles.marqueeRow} ${styles.marqueeReverse}`}>
          {[...skills, ...skills].reverse().map((skill, id) => (
            <div className={styles.skill} key={id}>
              <Image
                className={styles.skillImageContainer}
                src={getImageUrl(skill.imageSrc)}
                alt={skill.title}
                width={36}
                height={36}
              />
              <p>{skill.title}</p>
            </div>
          ))}
        </div>
      </div>

      <ul className={styles.history}>
        {history.map((historyItem, id) => (
          <li className={styles.historyItem} key={id} data-reveal>
            <div className={styles.timelineRail}>
              <span className={styles.timelineDot} />
              <span className={styles.timelineLine} data-timeline-line />
            </div>
            <div className={styles.historyItemDetails}>
              <Image
                src={getImageUrl(historyItem.imageSrc)}
                alt={`${historyItem.organisation} Logo`}
                width={44}
                height={32}
              />
              <h3>{`${historyItem.role}, ${historyItem.organisation}`}</h3>
              <p className={styles.dateRange}>{`${historyItem.startDate} — ${historyItem.endDate}`}</p>
              <ul>
                {historyItem.experiences.map((experience, expId) => (
                  <li key={expId}>{experience}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
};
