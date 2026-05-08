import { Check } from 'lucide-react';
import styles from './Pricing.module.css';

const tiers = [
  {
    name: 'Free',
    price: '$0',
    period: 'forever',
    description: 'Perfect for personal projects and exploring AI capabilities.',
    features: [
      'Unlimited chat messages',
      'Mistral-7B model access',
      'Basic code generation',
      '5 languages supported',
      'Community support',
    ],
    cta: 'Get Started Free',
    highlighted: false,
  },
  {
    name: 'Pro',
    price: '$12',
    period: 'per month',
    description: 'For power users who need the best AI experience available.',
    features: [
      'Everything in Free',
      'Priority inference queue',
      'GPT-4 class model access',
      '50+ languages supported',
      'API access (1M tokens/mo)',
      'Custom system prompts',
      'Priority email support',
    ],
    cta: 'Start Pro Trial',
    highlighted: true,
  },
  {
    name: 'Team',
    price: '$49',
    period: 'per month',
    description: 'Collaborate with your team and share AI capabilities at scale.',
    features: [
      'Everything in Pro',
      'Up to 10 team members',
      'Shared prompt library',
      'Usage analytics dashboard',
      'Unlimited API tokens',
      'SSO / SAML support',
      'Dedicated Slack support',
    ],
    cta: 'Contact Sales',
    highlighted: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>Pricing</span>
          <h2 className={styles.title}>Simple, Transparent Pricing</h2>
          <p className={styles.subtitle}>
            Start free and upgrade when you're ready. No credit card required.
          </p>
        </div>

        <div className={styles.grid}>
          {tiers.map(tier => (
            <div
              key={tier.name}
              className={`${styles.card} ${tier.highlighted ? styles.highlighted : ''}`}
            >
              {tier.highlighted && (
                <div className={styles.popularBadge}>Most Popular</div>
              )}
              <div className={styles.tierName}>{tier.name}</div>
              <div className={styles.priceRow}>
                <span className={styles.price}>{tier.price}</span>
                <span className={styles.period}>/{tier.period}</span>
              </div>
              <p className={styles.desc}>{tier.description}</p>

              <ul className={styles.features}>
                {tier.features.map(f => (
                  <li key={f} className={styles.featureItem}>
                    <Check size={15} className={styles.check} />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <button
                className={tier.highlighted ? styles.ctaHighlighted : styles.cta}
              >
                {tier.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
