import { motion } from 'framer-motion';

export default function AboutCard() {
  return (
    <motion.div
      className="card"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      style={{
        gridColumn: 'span 1',
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
        minHeight: 200,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <div style={{
          width: 52, height: 52, borderRadius: '50%',
          background: 'linear-gradient(135deg, #7c3aed, #06b6d4)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 22, fontWeight: 700, color: '#fff',
          boxShadow: '0 0 20px rgba(124,58,237,0.4)',
          flexShrink: 0,
        }}>
          R
        </div>
        <div>
          <div style={{ fontWeight: 600, fontSize: 15, color: 'var(--text-primary)' }}>Rakesh Kumar</div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>India 🇮🇳</div>
        </div>
      </div>

      <p style={{
        fontSize: 13.5,
        color: 'var(--text-secondary)',
        lineHeight: 1.7,
        flex: 1,
      }}>
        Passionate Full Stack Developer building scalable web apps with the{' '}
        <span style={{ color: 'var(--accent-violet)' }}>MERN</span> stack.
        I love crafting clean UIs and solving complex problems with elegant code.
      </p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
        {['Developer', 'Designer', 'Creator'].map(t => (
          <span key={t} className="tag">✦ {t}</span>
        ))}
      </div>
    </motion.div>
  );
}
