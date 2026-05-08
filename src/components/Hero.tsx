import { ArrowRight, Sparkles } from 'lucide-react';
import styles from './Hero.module.css';

export default function Hero() {
  function scrollTo(id: string) {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <section className={styles.hero}>
      <div className={styles.glow} />
      <div className={styles.grid} />

      <div className={styles.container}>
        <div className={styles.badge}>
          <Sparkles size={14} />
          <span>Powered by Mistral AI — Free & Open</span>
        </div>

        <h1 className={styles.title}>
          The Future of
          <br />
          <span className={styles.titleGradient}>Artificial Intelligence</span>
          <br />
          is Here
        </h1>

        <p className={styles.subtitle}>
          RedAI brings state-of-the-art AI capabilities to everyone. Chat, create,
          and automate — all powered by open-source technology with no hidden costs.
        </p>

        <div className={styles.actions}>
          <button
            className={styles.primaryBtn}
            onClick={() => scrollTo('#demo')}
          >
            Start Chatting Free
            <ArrowRight size={18} />
          </button>
          <button
            className={styles.secondaryBtn}
            onClick={() => scrollTo('#features')}
          >
            Explore Features
          </button>
        </div>

        <div className={styles.trustedBy}>
          <span className={styles.trustedLabel}>Trusted by communities on</span>
          <div className={styles.socialBadges}>
            <span className={styles.badge2}>Twitter / X</span>
            <span className={styles.badge2}>Discord</span>
            <span className={styles.badge2}>Reddit</span>
            <span className={styles.badge2}>GitHub</span>
          </div>
        </div>
      </div>

      <div className={styles.orbContainer}>
        <div className={styles.orb1} />
        <div className={styles.orb2} />
        <div className={styles.orb3} />
      </div>
    </section>
  );
}
