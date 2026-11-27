"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

import styles from "./Contact.module.css";
import contacts from "../../data/contacts.json";
import { getImageUrl } from "../../lib/utils";
import { CurrentYear } from "../CurrentYear";
import { Magnetic } from "../Magnetic/Magnetic";
import { getGsap, prefersReducedMotion } from "../../lib/gsap";

export const Contact = () => {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      gsap.from("[data-reveal]", {
        opacity: 0,
        y: 32,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.1,
        scrollTrigger: { trigger: root, start: "top 80%" },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  const emailContact = contacts.find((contact) => contact.title === "Email");

  return (
    <footer ref={rootRef} id="contact" className={styles.container}>
      <div className={styles.inner}>
        <p className={styles.eyebrow} data-reveal>
          <span className={styles.eyebrowIndex}>05</span> Get in touch
        </p>

        <h2 className={styles.headline} data-reveal>
          Let&apos;s build
          <br />
          something <em>great</em>.
        </h2>

        {emailContact && (
          <div className={styles.ctaRow} data-reveal>
            <Magnetic strength={0.25}>
              <a href={emailContact.link} className={styles.ctaBtn}>
                Say Hello ↗
              </a>
            </Magnetic>
            <p className={styles.subtitle}>
              Have a project in mind or just want to say hi? My inbox is
              always open.
            </p>
          </div>
        )}

        <ul className={styles.links} data-reveal>
          {contacts.map((contact, id) => (
            <li key={id}>
              <Magnetic strength={0.2} block>
                <a
                  href={contact.link}
                  target="_blank"
                  rel="noreferrer"
                  className={styles.linkCard}
                >
                  <Image
                    src={getImageUrl(contact.imageSrc)}
                    alt=""
                    className={styles.linkIcon}
                    width={40}
                    height={40}
                  />
                  <span>{contact.title}</span>
                </a>
              </Magnetic>
            </li>
          ))}
        </ul>
      </div>
      <p className={styles.copyright}>
        © <CurrentYear /> Koushik Dutta. Built with Next.js.
      </p>
    </footer>
  );
};
