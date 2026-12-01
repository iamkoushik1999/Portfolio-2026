import Image from "next/image";

import styles from "./ProjectCard.module.css";
import { getImageUrl } from "../../lib/utils";
import { RollText } from "../RollText/RollText";

const TINTS = ["lilac", "sky", "mint", "sand", "lilac"];

export const ProjectCard = ({
  project: { title, imageSrc, description, skills, demo, source, demoStatus },
  index = 0,
}) => {
  const tint = TINTS[index % TINTS.length];
  const offline = demoStatus === "offline";
  const panelHref = offline ? source : demo;

  return (
    <article className={styles.card} data-reveal>
      <a
        href={panelHref}
        className={`${styles.panel} ${styles[tint]} ${index % 2 === 0 ? styles.tall : styles.wide}`}
        target="_blank"
        rel="noreferrer"
        aria-label={offline ? `${title} — view source code` : `${title} — open live demo`}
        data-track={offline ? "project-source-click" : "project-demo-click"}
        data-track-project={title}
        data-track-location="panel"
        data-clip
      >
        <span className={styles.parallax} data-parallax>
          <span className={styles.shot}>
            <Image
              src={getImageUrl(imageSrc)}
              alt={`Screenshot of ${title}`}
              fill
              sizes="(max-width: 960px) 90vw, 46vw"
            />
          </span>
        </span>
        <span className={styles.badge}>
          {offline ? "View source" : "Live demo"} <span aria-hidden="true">↗</span>
        </span>
      </a>

      <div className={styles.info}>
        <div className={styles.titleRow}>
          <h3 className={styles.title}>{title}</h3>
          <span className={styles.index}>{String(index + 1).padStart(2, "0")}</span>
        </div>
        <p className={styles.description}>{description}</p>
        <p className={styles.stack}>{skills.join(" · ")}</p>
        <div className={styles.links}>
          {offline ? (
            <span className={styles.offline}>Demo currently offline</span>
          ) : (
            <a
              href={demo}
              target="_blank"
              rel="noreferrer"
              data-track="project-demo-click"
              data-track-project={title}
              data-track-location="link"
            >
              <RollText>Live demo ↗</RollText>
            </a>
          )}
          <a
            href={source}
            target="_blank"
            rel="noreferrer"
            data-track="project-source-click"
            data-track-project={title}
            data-track-location="link"
          >
            <RollText>Source ↗</RollText>
          </a>
        </div>
      </div>
    </article>
  );
};
