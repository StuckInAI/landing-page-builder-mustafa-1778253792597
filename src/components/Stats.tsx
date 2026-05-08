import styles from './Stats.module.css';

const stats = [
  { value: '10M+', label: 'API Calls Daily' },
  { value: '98.9%', label: 'Uptime SLA' },
  { value: '150ms', label: 'Avg Response' },
  { value: '50K+', label: 'Active Users' },
];

export default function Stats() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        {stats.map(stat => (
          <div key={stat.label} className={styles.statItem}>
            <span className={styles.value}>{stat.value}</span>
            <span className={styles.label}>{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
