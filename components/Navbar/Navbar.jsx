'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import styles from './Navbar.module.css';
import { ThemeToggle } from '../ThemeToggle/ThemeToggle';
import { RollText } from '../RollText/RollText';

const NAV_LINKS = [
  { label: 'About', href: '/#about' },
  { label: 'Work', href: '/#projects' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Certifications', href: '/#certifications' },
  { label: 'Blogs', href: '/blogs' },
];

export const Navbar = () => {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [activeHash, setActiveHash] = useState('');
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 12);
      if (y > 240 && y > lastY.current + 4) setHidden(true);
      else if (y < lastY.current - 4 || y <= 240) setHidden(false);
      lastY.current = y;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (pathname !== '/') return;

    const sectionIds = NAV_LINKS.filter((link) => link.href.startsWith('/#')).map(
      (link) => link.href.slice(2)
    );
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveHash(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: [0, 0.25, 0.5, 0.75, 1] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleLogoClick = (event) => {
    setMenuOpen(false);
    if (pathname !== '/') return;

    const isPlainLeftClick =
      event.button === 0 &&
      !event.metaKey &&
      !event.ctrlKey &&
      !event.shiftKey &&
      !event.altKey;
    if (!isPlainLeftClick) return;
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const classes = [
    styles.navbar,
    scrolled ? styles.scrolled : '',
    hidden && !menuOpen ? styles.hidden : '',
    menuOpen ? styles.open : '',
  ].join(' ');

  return (
    <nav className={classes} aria-label='Primary'>
      <Link className={styles.logo} href='/' onClick={handleLogoClick}>
        Koushik Dutta
      </Link>

      <ul className={`${styles.links} ${menuOpen ? styles.linksOpen : ''}`}>
        {NAV_LINKS.map(({ label, href }, index) => {
          const isActive =
            pathname === '/' && href.startsWith('/#') && href.slice(1) === activeHash;
          return (
            <li key={href} className={isActive ? styles.active : ''}>
              <Link href={href} onClick={() => setMenuOpen(false)}>
                <span className={styles.num}>0{index + 1}</span>
                <RollText>{label}</RollText>
              </Link>
            </li>
          );
        })}
      </ul>

      <div className={styles.right}>
        <ThemeToggle />
        <Link
          className={styles.cta}
          href='/#contact'
          data-track='lets-talk-click'
          onClick={() => setMenuOpen(false)}>
          <RollText>Let&apos;s talk</RollText>
        </Link>
        <button
          type='button'
          className={styles.menuBtn}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}>
          {menuOpen ? 'Close' : 'Menu'}
        </button>
      </div>
    </nav>
  );
};
