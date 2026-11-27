'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import styles from './Navbar.module.css';
import { ThemeToggle } from '../ThemeToggle/ThemeToggle';
import { Magnetic } from '../Magnetic/Magnetic';

const NAV_LINKS = [
  {
    label: 'About',
    href: '/#about',
  },
  {
    label: 'Experience',
    href: '/#experience',
  },
  {
    label: 'Certifications',
    href: '/#certifications',
  },
  {
    label: 'Projects',
    href: '/#projects',
  },
  {
    label: 'Blogs',
    href: '/blogs',
  },
  {
    label: 'Contact',
    href: '/#contact',
  },
];

export const Navbar = () => {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHash, setActiveHash] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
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

  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
      <Link className={styles.title} href='/' onClick={handleLogoClick}>
        Koushik<span className={styles.titleDot}>.</span>dev
      </Link>

      <div className={styles.navRight}>
        <ThemeToggle />

        <button
          type='button'
          className={`${styles.menuBtn} ${menuOpen ? styles.menuBtnOpen : ''}`}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}>
          <span />
          <span />
          <span />
        </button>

        <ul
          className={`${styles.menuItems} ${menuOpen ? styles.menuOpen : ''}`}>
          {NAV_LINKS.map(({ label, href }) => {
            const isActive =
              pathname === '/' && href.startsWith('/#') && href.slice(1) === activeHash;
            return (
              <li key={href} className={isActive ? styles.active : ''}>
                <Link href={href} onClick={() => setMenuOpen(false)}>
                  {label}
                </Link>
              </li>
            );
          })}
          <li className={styles.menuCta}>
            <Magnetic strength={0.3}>
              <Link href='/#contact' onClick={() => setMenuOpen(false)}>
                Let&apos;s talk
              </Link>
            </Magnetic>
          </li>
        </ul>
      </div>
    </nav>
  );
};
