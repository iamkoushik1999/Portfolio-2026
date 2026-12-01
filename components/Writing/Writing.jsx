"use client";

import { useRef } from "react";
import Link from "next/link";

import styles from "./Writing.module.css";
import { getAllBlogs } from "../../lib/blog";
import { useReveal } from "../../hooks/useReveal";
import { RollText } from "../RollText/RollText";

const formatDate = (dateString) => {
  const date = new Date(dateString);
  const dd = String(date.getUTCDate()).padStart(2, "0");
  const mm = String(date.getUTCMonth() + 1).padStart(2, "0");
  const yy = String(date.getUTCFullYear()).slice(-2);
  return `${dd}.${mm}.${yy}`;
};

export const Writing = () => {
  const rootRef = useRef(null);
  useReveal(rootRef);
  const blogs = getAllBlogs();

  if (blogs.length === 0) return null;

  return (
    <section ref={rootRef} className={styles.container} id="writing">
      <p className={styles.label} data-reveal>
        <span>(05)</span> Writing
      </p>

      <div className={styles.head}>
        <h2 className={styles.title} data-lines>
          <span className={styles.mask}>
            <span className={styles.line} data-line>
              What I&apos;m writing
            </span>
          </span>
        </h2>
        <Link href="/blogs" className={styles.all} data-reveal>
          <RollText>All posts →</RollText>
        </Link>
      </div>

      <ul className={styles.list}>
        {blogs.map((blog) => (
          <li key={blog.slug} data-reveal>
            <Link
              href={`/blogs/${blog.slug}`}
              className={styles.row}
              data-track="blog-post-click"
              data-track-post={blog.slug}
            >
              <span className={styles.date}>{formatDate(blog.date)}</span>
              <span className={styles.tag}>{blog.tags[0]}</span>
              <span className={styles.name}>{blog.title}</span>
              <span className={styles.read}>{blog.readTime}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
};
