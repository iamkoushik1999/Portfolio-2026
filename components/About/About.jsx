"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

import styles from "./About.module.css";
import { getImageUrl } from "../../lib/utils";
import { getGsap, prefersReducedMotion } from "../../lib/gsap";

export const About = () => {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      gsap.from("[data-reveal]", {
        opacity: 0,
        y: 36,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.12,
        scrollTrigger: {
          trigger: root,
          start: "top 78%",
        },
      });

      gsap.fromTo(
        "[data-mask]",
        { clipPath: "inset(0 0 0 100%)" },
        {
          clipPath: "inset(0 0 0 0%)",
          duration: 1.1,
          ease: "power4.out",
          scrollTrigger: {
            trigger: root,
            start: "top 70%",
          },
        }
      );
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} className={styles.container} id="about">
      <div className={styles.index} data-reveal>
        <span>01</span>
        <p className={styles.eyebrow}>About Me</p>
      </div>

      <div className={styles.grid}>
        <h2 className={styles.title} data-reveal>
          Backend-first engineer who also{" "}
          <em className={styles.titleAccent}>ships the frontend that talks to it.</em>
        </h2>

        <div className={styles.imageCol} data-reveal>
          <div className={styles.imageWrap} data-mask>
            <Image
              className={styles.aboutImage}
              src={getImageUrl("about/aboutImage.png")}
              alt="Illustration of Koushik using a laptop"
              fill
              sizes="(max-width: 480px) 80vw, (max-width: 830px) 60vw, 32vw"
            />
          </div>
        </div>

        <ul className={styles.aboutItems}>
          <li className={styles.aboutItem} data-reveal>
            <span className={styles.itemIndex}>01</span>
            <Image
              src={getImageUrl("about/serverIcon.png")}
              alt=""
              width={48}
              height={48}
            />
            <div>
              <h3>Backend Developer</h3>
              <p>
                I design and build fast, reliable APIs and backend systems with
                Node, Express and MongoDB, taking projects from schema design
                through to production deployment.
              </p>
            </div>
          </li>
          <li className={styles.aboutItem} data-reveal>
            <span className={styles.itemIndex}>02</span>
            <Image
              src={getImageUrl("about/cursorIcon.png")}
              alt=""
              width={48}
              height={48}
            />
            <div>
              <h3>React Contributor</h3>
              <p>
                Alongside backend work, I contribute to frontend features in
                React, keeping components clean, accessible and easy to
                maintain.
              </p>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
};
