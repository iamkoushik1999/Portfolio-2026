"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

import styles from "./ProjectCard.module.css";
import { getImageUrl } from "../../lib/utils";
import { getGsap, isFinePointer, prefersReducedMotion } from "../../lib/gsap";
import { Magnetic } from "../Magnetic/Magnetic";

export const ProjectCard = ({
  project: { title, imageSrc, description, skills, demo, source },
  index = 0,
}) => {
  const containerRef = useRef(null);
  const frameRef = useRef(null);
  const emergeRef = useRef(null);
  const reversed = index % 2 === 1;

  useEffect(() => {
    const root = emergeRef.current;
    if (!root || prefersReducedMotion()) return;

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      gsap.from(root, {
        opacity: 0,
        scale: 0.86,
        rotateY: reversed ? 20 : -20,
        x: reversed ? 40 : -40,
        duration: 1.1,
        ease: "power4.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: root,
          start: "top 85%",
        },
      });
    });

    return () => ctx.revert();
  }, [reversed]);

  const handleMouseMove = (event) => {
    const card = containerRef.current;
    if (!card || !isFinePointer()) return;

    const rect = card.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    card.style.setProperty("--tilt-y", `${(px - 0.5) * 12}deg`);
    card.style.setProperty("--tilt-x", `${(0.5 - py) * 12}deg`);
    card.style.setProperty("--glare-x", `${px * 100}%`);
    card.style.setProperty("--glare-y", `${py * 100}%`);
  };

  const handleMouseLeave = () => {
    const card = containerRef.current;
    if (!card) return;
    card.style.setProperty("--tilt-y", "0deg");
    card.style.setProperty("--tilt-x", "0deg");
  };

  return (
    <div
      ref={containerRef}
      className={`${styles.container} ${reversed ? styles.reversed : ""}`}
    >
      <div className={styles.visual}>
        <span className={styles.bigIndex} aria-hidden="true">
          {String(index + 1).padStart(2, "0")}
        </span>
        <div ref={emergeRef} className={styles.emerge}>
          <div
            ref={frameRef}
            className={styles.frame}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            <div className={styles.glare} aria-hidden="true" />
            <div className={styles.frameBar}>
              <span />
              <span />
              <span />
            </div>
            <div className={styles.imageWrap}>
              <Image
                className={styles.image}
                src={getImageUrl(imageSrc)}
                alt={`Screenshot of ${title}`}
                fill
                sizes="(max-width: 830px) 90vw, 46vw"
              />
            </div>
          </div>
        </div>
      </div>

      <div className={styles.body}>
        <p className={styles.kicker}>Case study</p>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>
        <ul className={styles.skills}>
          {skills.map((skill, id) => (
            <li className={styles.skill} key={id}>
              {skill}
            </li>
          ))}
        </ul>
        <div className={styles.links}>
          <Magnetic strength={0.3} className={styles.linkFlex}>
            <a href={demo} className={styles.link} target="_blank" rel="noreferrer">
              Live Demo
            </a>
          </Magnetic>
          <Magnetic strength={0.3} className={styles.linkFlex}>
            <a href={source} className={styles.linkOutline} target="_blank" rel="noreferrer">
              Source
            </a>
          </Magnetic>
        </div>
      </div>
    </div>
  );
};
