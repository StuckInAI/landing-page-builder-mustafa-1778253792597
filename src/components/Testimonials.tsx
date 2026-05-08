import styles from './Testimonials.module.css';

const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'Product Designer @ Figma',
    initials: 'SC',
    content:
      'RedAI transformed my workflow. I generate UI copy, brainstorm features, and prototype ideas in minutes. The quality rivals ChatGPT at zero cost.',
  },
  {
    name: 'Marcus Webb',
    role: 'Senior Engineer @ Stripe',
    initials: 'MW',
    content:
      'Finally an AI tool that actually respects my privacy. The code generation is stellar — it even caught a race condition I missed after two hours of debugging.',
  },
  {
    name: 'Priya Patel',
    role: 'Content Lead @ Buffer',
    initials: 'PP',
    content:
      'I manage 12 social channels. RedAI drafts platform-specific posts tailored to each audience. Our engagement went up 43% in the first month.',
  },
  {
    name: 'James O\'Brien',
    role: 'Founder @ DevLaunch',
    initials: 'JO',
    content:
      'Shipped our MVP in half the time using RedAI for everything from database schemas to marketing emails. It\'s the co-founder I never had.',
  },
  {
    name: 'Lena Hoffmann',
    role: 'Data Scientist @ Zalando',
    initials: 'LH',
    content:
      'The multilingual support is exceptional. I switch between German, English, and French seamlessly — the context awareness is impressive.',
  },
  {
    name: 'Alex Kim',
    role: 'CTO @ NexaCloud',
    initials: 'AK',
    content:
      'We integrated RedAI into our internal tools via the free API. The response quality is production-ready and the latency is surprisingly low.',
  },
];

export default function Testimonials() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>Testimonials</span>
          <h2 className={styles.title}>Loved by Thousands</h2>
          <p className={styles.subtitle}>
            Join a growing community of developers, creators, and entrepreneurs who rely on RedAI daily.
          </p>
        </div>

        <div className={styles.grid}>
          {testimonials.map(t => (
            <div key={t.name} className={styles.card}>
              <div className={styles.stars}>
                {'★★★★★'}
              </div>
              <p className={styles.content}>{t.content}</p>
              <div className={styles.author}>
                <div className={styles.avatar}>{t.initials}</div>
                <div>
                  <div className={styles.name}>{t.name}</div>
                  <div className={styles.role}>{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
