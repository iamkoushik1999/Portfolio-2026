"use client";

import { useRef } from "react";

import styles from "./Contact.module.css";
import contacts from "../../data/contacts.json";
import { CurrentYear } from "../CurrentYear";
import { Magnetic } from "../Magnetic/Magnetic";
import { RollText } from "../RollText/RollText";
import { useReveal } from "../../hooks/useReveal";

const CYCLE_WORDS = ["reliable.", "scalable.", "useful.", "fast."];

const setup = (gsap, ScrollTrigger, root) => {
  const inner = root.querySelector("[data-cycle-inner]");
  if (inner) {
    const steps = CYCLE_WORDS.length;
    const tl = gsap.timeline({ repeat: -1 });
    for (let i = 1; i <= steps; i += 1) {
      tl.to(
        inner,
        { yPercent: -(100 / (steps + 1)) * i, duration: 1, ease: "expo.inOut" },
        "+=1.5"
      );
    }
    tl.set(inner, { yPercent: 0 });
  }

  gsap.fromTo(
    root,
    { borderTopLeftRadius: 0, borderTopRightRadius: 0 },
    {
      borderTopLeftRadius: 44,
      borderTopRightRadius: 44,
      ease: "none",
      scrollTrigger: {
        trigger: root,
        start: "top bottom",
        end: "top 35%",
        scrub: true,
      },
    }
  );
};

export const Contact = () => {
  const rootRef = useRef(null);
  useReveal(rootRef, setup);

  const email = contacts.find((contact) => contact.title === "Email");
  const cycle = [...CYCLE_WORDS, CYCLE_WORDS[0]];

  return (
    <footer ref={rootRef} id="contact" className={styles.container}>
      <p className={styles.label} data-reveal>
        <span>(06)</span> Get in touch
      </p>

      <h2 className={styles.headline} data-lines>
        <span className={styles.mask}>
          <span className={styles.line} data-line>
            Let&apos;s build
          </span>
        </span>
        <span className={styles.mask}>
          <span className={styles.line} data-line>
            something
          </span>
        </span>
        <span className={styles.mask}>
          <span className={styles.line} data-line>
            <span className={styles.cycle}>
              <span className={styles.cycleInner} data-cycle-inner>
                {cycle.map((word, index) => (
                  <span key={index} aria-hidden={index !== 0}>
                    {word}
                  </span>
                ))}
              </span>
            </span>
          </span>
        </span>
      </h2>

      <div className={styles.row}>
        <div className={styles.cta} data-reveal>
          <p>
            Have a project in mind or just want to say hi? My inbox is always
            open.
          </p>
          {email && (
            <Magnetic strength={0.2}>
              <a
                href={email.link}
                className={styles.button}
                data-track="email-click"
                data-track-location="footer"
              >
                <RollText>Get in touch ↗</RollText>
              </a>
            </Magnetic>
          )}
        </div>

        <ul className={styles.links} data-reveal>
          {contacts.map((contact) => (
            <li key={contact.title}>
              <a
                href={contact.link}
                target={contact.link.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                download={contact.link.endsWith(".pdf") ? "" : undefined}
                data-track={contact.link.endsWith(".pdf") ? "cv-download" : "contact-link-click"}
                data-track-location="footer"
                data-track-link={contact.title}
              >
                <RollText>{contact.title}</RollText>
                <span aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className={styles.bottom}>
        <p>
          © <CurrentYear /> Koushik Dutta. Built with Next.js.
        </p>
        <a
          href="#top"
          className={styles.top}
          onClick={(event) => {
            event.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          <RollText>Back to top ↑</RollText>
        </a>
      </div>
    </footer>
  );
};
