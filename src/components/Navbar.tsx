import { useState } from 'react';
import { Menu, X, Zap } from 'lucide-react';
import styles from './Navbar.module.css';

const navLinks = [
  { label: 'Features', href: '#features' },
  { label: 'Demo', href: '#demo' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Community', href: '#social' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  function handleNavClick(href: string) {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }

  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        <div className={styles.logo}>
          <Zap size={22} fill="currentColor" />
          <span>RedAI</span>
        </div>

        <ul className={styles.links}>
          {navLinks.map(link => (
            <li key={link.href}>
              <button
                className={styles.navLink}
                onClick={() => handleNavClick(link.href)}
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        <div className={styles.cta}>
          <button className={styles.ctaBtn} onClick={() => handleNavClick('#demo')}>
            Try for Free
          </button>
        </div>

        <button
          className={styles.menuBtn}
          onClick={() => setOpen(o => !o)}
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {open && (
        <div className={styles.mobileMenu}>
          {navLinks.map(link => (
            <button
              key={link.href}
              className={styles.mobileLink}
              onClick={() => handleNavClick(link.href)}
            >
              {link.label}
            </button>
          ))}
          <button
            className={styles.mobileCta}
            onClick={() => handleNavClick('#demo')}
          >
            Try for Free
          </button>
        </div>
      )}
    </header>
  );
}
