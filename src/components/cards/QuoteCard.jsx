import { motion } from 'framer-motion';

const QUOTE = {
  text: "Code is like humor. When you have to explain it, it’s bad.",
  author: "Cory House"
};

export default function QuoteCard() {
  return (
    <motion.div
      className="card"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
      style={{
        gridColumn: 'span 3',
        minHeight: 120,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        background: 'rgba(255,255,255,0.015)',
        position: 'relative',
        overflow: 'hidden',
        textAlign: 'center',
        padding: '32px 40px',
      }}
    >
      <div style={{
        position: 'absolute',
        top: 10,
        left: 20,
        fontSize: 64,
        color: 'rgba(124,58,237,0.08)',
        fontFamily: 'serif',
        lineHeight: 1,
      }}>“</div>

      <p style={{
        fontSize: 'clamp(1.1rem, 2vw, 1.4rem)',
        fontWeight: 500,
        color: 'var(--text-secondary)',
        lineHeight: 1.5,
        fontStyle: 'italic',
        position: 'relative',
        zIndex: 1,
        maxWidth: 700,
      }}>
        {QUOTE.text}
      </p>

      <div style={{
        marginTop: 16,
        fontSize: 13,
        color: 'var(--text-muted)',
        fontFamily: 'var(--font-mono)',
        display: 'flex',
        alignItems: 'center',
        gap: 8,
      }}>
        <div style={{ width: 20, height: 1, background: 'rgba(255,255,255,0.1)' }} />
        {QUOTE.author}
      </div>
    </motion.div>
  );
}
