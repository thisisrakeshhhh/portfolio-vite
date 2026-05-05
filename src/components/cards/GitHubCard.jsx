import { motion } from 'framer-motion';

const STATS = [
  { label: 'Repos', value: '25+', color: '#7c3aed' },
  { label: 'Commits', value: '100+', color: '#06b6d4' },
];

export default function GitHubCard() {
  return (
    <motion.div
      className="card"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
      style={{ gridColumn: 'span 1', minHeight: 180 }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
        <h3 style={{
          fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)',
          textTransform: 'uppercase', letterSpacing: '0.08em', fontFamily: 'var(--font-mono)',
        }}>
          GitHub
        </h3>
        <a
          href="https://github.com/thisisrakeshhhh"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            fontSize: 11, color: 'var(--accent-violet)',
            fontFamily: 'var(--font-mono)',
            background: 'rgba(124,58,237,0.1)',
            border: '1px solid rgba(124,58,237,0.2)',
            padding: '3px 10px', borderRadius: 99,
          }}
        >
          @thisisrakeshhhh
        </a>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 16 }}>
        {STATS.map(({ label, value, color }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 + i * 0.08 }}
            style={{
              padding: '12px 14px',
              borderRadius: 10,
              background: `${color}0f`,
              border: `1px solid ${color}25`,
              textAlign: 'center',
            }}
          >
            <div style={{ fontSize: 20, fontWeight: 700, color, fontFamily: 'var(--font-mono)' }}>{value}</div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>{label}</div>
          </motion.div>
        ))}
      </div>

      <div>
        <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 8, fontFamily: 'var(--font-mono)' }}>
          150+ contributions in 2024 - 2026
        </div>
        <div style={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
          {Array.from({ length: 91 }).map((_, i) => {
            let probability = 0.1;
            if (i > 45) probability = 0.4;
            if (i > 70) probability = 0.7;
            
            const intensity = Math.random();
            const isActive = intensity < probability;
            
            const opacity = !isActive ? 0.06 : intensity < 0.4 ? 0.25 : intensity < 0.7 ? 0.55 : 1;
            
            return (
              <div
                key={i}
                style={{
                  width: 7, height: 7,
                  borderRadius: 2,
                  background: `rgba(124, 58, 237, ${opacity})`,
                  flexShrink: 0,
                }}
              />
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
