"use client";

import { useRef } from "react";
import Image from "next/image";

import styles from "./ProjectCard.module.css";
import { getImageUrl } from "../../lib/utils";

export const ProjectCard = ({
  project: { title, imageSrc, description, skills, demo, source },
  index = 0,
}) => {
  const cardRef = useRef(null);

  const handleMouseMove = (event) => {
    const card = cardRef.current;
    if (!card || !window.matchMedia("(pointer: fine)").matches) return;

    const rect = card.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    card.style.setProperty("--tilt-y", `${(px - 0.5) * 10}deg`);
    card.style.setProperty("--tilt-x", `${(0.5 - py) * 10}deg`);
    card.style.setProperty("--glare-x", `${px * 100}%`);
    card.style.setProperty("--glare-y", `${py * 100}%`);
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.setProperty("--tilt-y", "0deg");
    card.style.setProperty("--tilt-x", "0deg");
  };

  return (
    <div
      ref={cardRef}
      className={styles.container}
      data-aos="fade-up"
      data-aos-delay={(index % 3) * 100}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className={styles.glare} aria-hidden="true" />
      <div className={styles.imageWrap}>
        <Image
          className={styles.image}
          src={getImageUrl(imageSrc)}
          alt={`Screenshot of ${title}`}
          fill
          sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 380px"
        />
      </div>
      <div className={styles.body}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>
        <ul className={styles.skills}>
          {skills.map((skill, id) => {
            return (
              <li className={styles.skill} key={id}>
                {skill}
              </li>
            );
          })}
        </ul>
        <div className={styles.links}>
          <a
            href={demo}
            className={styles.link}
            target="_blank"
            rel="noreferrer"
          >
            Demo
          </a>
          <a
            href={source}
            className={styles.linkOutline}
            target="_blank"
            rel="noreferrer"
          >
            Source
          </a>
        </div>
      </div>
    </div>
  );
};
