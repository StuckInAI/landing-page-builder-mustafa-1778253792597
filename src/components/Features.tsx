import { Brain, Zap, Shield, Globe, Code, Sparkles } from 'lucide-react';
import styles from './Features.module.css';

const features = [
  {
    icon: Brain,
    title: 'Advanced Reasoning',
    description:
      'Powered by Mistral 7B, RedAI understands complex queries and delivers nuanced, accurate responses across any domain.',
  },
  {
    icon: Zap,
    title: 'Lightning Fast',
    description:
      'Experience sub-second AI responses with our optimized inference pipeline. No waiting, no lag — just instant intelligence.',
  },
  {
    icon: Shield,
    title: 'Privacy First',
    description:
      'Your conversations are never stored or used for training. Full data sovereignty with optional on-device processing.',
  },
  {
    icon: Globe,
    title: 'Multi-Language',
    description:
      'Communicate fluently in 50+ languages. RedAI understands context and cultural nuances for truly global reach.',
  },
  {
    icon: Code,
    title: 'Code Generation',
    description:
      'Write, debug, and explain code in any language. From Python scripts to complex architectures — AI does the heavy lifting.',
  },
  {
    icon: Sparkles,
    title: 'Creative Writing',
    description:
      'Generate stories, marketing copy, emails, and more. RedAI adapts to your voice and style with every interaction.',
  },
];

export default function Features() {
  return (
    <section id="features" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>Capabilities</span>
          <h2 className={styles.title}>Everything You Need from AI</h2>
          <p className={styles.subtitle}>
            RedAI packs professional-grade AI features into a sleek, intuitive platform
            that anyone can use — no technical expertise required.
          </p>
        </div>

        <div className={styles.grid}>
          {features.map(feature => {
            const Icon = feature.icon;
            return (
              <div key={feature.title} className={styles.card}>
                <div className={styles.iconWrap}>
                  <Icon size={22} />
                </div>
                <h3 className={styles.cardTitle}>{feature.title}</h3>
                <p className={styles.cardDesc}>{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
