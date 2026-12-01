import fs from "node:fs";
import path from "node:path";

import styles from "./page.module.css";
import { Navbar } from "../components/Navbar/Navbar";
import { Hero } from "../components/Hero/Hero";
import { About } from "../components/About/About";
import { Experience } from "../components/Experience/Experience";
import { Certifications } from "../components/Certifications/Certifications";
import { Projects } from "../components/Projects/Projects";
import { Writing } from "../components/Writing/Writing";
import { Contact } from "../components/Contact/Contact";
import { SITE_URL, SITE_NAME, SITE_DESCRIPTION } from "../lib/site";
import skills from "../data/skills.json";
import contacts from "../data/contacts.json";
import education from "../data/education.json";

const buildJsonLd = (photo) => ({
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE_NAME,
  url: SITE_URL,
  image: `${SITE_URL}${photo ?? "/assets/hero/heroImage.png"}`,
  jobTitle: "Full Stack Developer",
  description: SITE_DESCRIPTION,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Kolkata",
    addressCountry: "IN",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: education[0].institution,
  },
  knowsAbout: skills.map((skill) => skill.title),
  sameAs: contacts
    .filter((contact) => contact.link.startsWith("http"))
    .map((contact) => contact.link),
});

// Drop a portrait at public/assets/profile/photo.(jpg|jpeg|png|webp) and the
// hero picks it up automatically.
const findPhoto = () => {
  const dir = path.join(process.cwd(), "public", "assets", "profile");
  const file = ["jpg", "jpeg", "png", "webp"]
    .map((ext) => `photo.${ext}`)
    .find((name) => fs.existsSync(path.join(dir, name)));
  return file ? `/assets/profile/${file}` : null;
};

export default function Home() {
  const photo = findPhoto();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildJsonLd(photo)).replace(/</g, "\\u003c"),
        }}
      />
      <div className={styles.App}>
        <Navbar />
        <main id="main">
          <Hero photo={photo} />
          <About />
          <Projects />
          <Experience />
          <Certifications />
          <Writing />
        </main>
        <Contact />
      </div>
    </>
  );
}
