"use client";

import { useRef } from "react";
import Image from "next/image";

import styles from "./Experience.module.css";
import skills from "../../data/skills.json";
import history from "../../data/history.json";
import education from "../../data/education.json";
import { getImageUrl } from "../../lib/utils";
import { useReveal } from "../../hooks/useReveal";

export const Experience = () => {
  const rootRef = useRef(null);
  useReveal(rootRef);

  return (
    <section ref={rootRef} className={styles.container} id="experience">
      <p className={styles.label} data-reveal>
        <span>(03)</span> Experience
      </p>

      <h2 className={styles.title} data-lines>
        <span className={styles.mask}>
          <span className={styles.line} data-line>
            Skills &amp;
          </span>
        </span>
        <span className={styles.mask}>
          <span className={styles.line} data-line>
            work history
          </span>
        </span>
      </h2>

      <div className={styles.block}>
        <p className={styles.blockLabel} data-reveal>
          Toolbox
        </p>
        <ul className={styles.skills}>
          {skills.map((skill, id) => (
            <li className={styles.skill} key={skill.title} data-reveal>
              <span className={styles.skillIndex}>
                {String(id + 1).padStart(2, "0")}
              </span>
              <span className={styles.skillTitle}>{skill.title}</span>
              <Image
                className={styles.skillIcon}
                src={getImageUrl(skill.imageSrc)}
                alt=""
                width={44}
                height={44}
              />
            </li>
          ))}
        </ul>
      </div>

      <div className={styles.block}>
        <p className={styles.blockLabel} data-reveal>
          Roles
        </p>
        <ul className={styles.history}>
          {history.map((item) => (
            <li className={styles.role} key={`${item.organisation}-${item.startDate}`} data-reveal>
              <div className={styles.roleMeta}>
                <Image
                  src={getImageUrl(item.imageSrc)}
                  alt={`${item.organisation} logo`}
                  width={48}
                  height={36}
                />
                <p>
                  {item.startDate} — {item.endDate}
                </p>
              </div>
              <div className={styles.roleBody}>
                <h3>{item.role}</h3>
                <p className={styles.org}>{item.organisation}</p>
                <ul>
                  {item.experiences.map((experience) => (
                    <li key={experience}>{experience}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className={styles.block}>
        <p className={styles.blockLabel} data-reveal>
          Education
        </p>
        <ul className={styles.history}>
          {education.map((item) => (
            <li className={styles.role} key={item.institution} data-reveal>
              <div className={styles.roleMeta}>
                <p>{item.period}</p>
              </div>
              <div className={styles.roleBody}>
                <h3>{item.degree}</h3>
                <p className={styles.org}>{item.institution}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
