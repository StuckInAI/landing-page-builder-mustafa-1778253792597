import { Zap } from 'lucide-react';
import styles from './Footer.module.css';

const footerLinks = [
  {
    heading: 'Product',
    links: ['Features', 'Pricing', 'Changelog', 'Roadmap'],
  },
  {
    heading: 'Developers',
    links: ['API Docs', 'GitHub', 'Status', 'CLI'],
  },
  {
    heading: 'Company',
    links: ['About', 'Blog', 'Careers', 'Press'],
  },
  {
    heading: 'Legal',
    links: ['Privacy', 'Terms', 'Cookies', 'Security'],
  },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <div className={styles.logo}>
              <Zap size={20} fill="currentColor" />
              <span>RedAI</span>
            </div>
            <p className={styles.tagline}>
              Democratizing AI for everyone.
              <br />
              Built on open-source, made for the world.
            </p>
          </div>

          <div className={styles.linksGrid}>
            {footerLinks.map(col => (
              <div key={col.heading} className={styles.col}>
                <div className={styles.colHeading}>{col.heading}</div>
                <ul className={styles.colLinks}>
                  {col.links.map(link => (
                    <li key={link}>
                      <a href="#" className={styles.colLink}>{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.bottom}>
          <span className={styles.copy}>
            © {new Date().getFullYear()} RedAI. All rights reserved.
          </span>
          <span className={styles.powered}>
            Powered by Mistral AI & Hugging Face
          </span>
        </div>
      </div>
    </footer>
  );
}
