import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const TITLES = [
  'Full Stack Developer',
  'MERN Stack Engineer',
  'UI/UX Enthusiast',
  'Problem Solver',
];

export default function HeroCard() {
  const [titleIndex, setTitleIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = TITLES[titleIndex];
    let timeout;

    if (!isDeleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80);
    } else if (!isDeleting && displayed.length === current.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2200);
    } else if (isDeleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length - 1)), 45);
    } else if (isDeleting && displayed.length === 0) {
      setIsDeleting(false);
      setTitleIndex((i) => (i + 1) % TITLES.length);
    }

    return () => clearTimeout(timeout);
  }, [displayed, isDeleting, titleIndex]);

  return (
    <motion.div
      className="card hero-card col-span-2"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      style={{
        minHeight: '200px',
        background: 'linear-gradient(135deg, rgba(124,58,237,0.12) 0%, rgba(6,182,212,0.06) 100%)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div className="glow-orb" style={{
        width: 200, height: 200,
        background: 'radial-gradient(circle, rgba(124,58,237,0.3), transparent 70%)',
        top: -60, right: -60,
      }} />
      <div className="glow-orb" style={{
        width: 150, height: 150,
        background: 'radial-gradient(circle, rgba(6,182,212,0.2), transparent 70%)',
        bottom: -40, left: 100,
      }} />

      <div style={{ display: 'flex', alignItems: 'center', gap: 8, position: 'relative', zIndex: 1 }}>
        <span style={{
          display: 'inline-flex', alignItems: 'center', gap: 6,
          padding: '5px 12px', borderRadius: 99,
          background: 'rgba(16,185,129,0.12)', border: '1px solid rgba(16,185,129,0.25)',
          fontSize: 12, fontWeight: 500, color: '#10b981',
          fontFamily: 'var(--font-mono)',
        }}>
          <span style={{
            width: 7, height: 7, borderRadius: '50%',
            background: '#10b981',
            animation: 'pulse-glow 2s ease-in-out infinite',
            boxShadow: '0 0 6px #10b981',
          }} />
          Open to Work
        </span>
      </div>

      <div style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ fontSize: 14, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', marginBottom: 8 }}>
          👋 Hey, I'm
        </div>
        <h1 style={{
          fontSize: 'clamp(2rem, 5vw, 3.2rem)',
          fontWeight: 800,
          lineHeight: 1.1,
          marginBottom: 12,
          letterSpacing: '-0.03em',
        }}>
          <span className="gradient-text">Rakesh Kumar</span>
        </h1>
        <div style={{
          fontSize: 'clamp(1rem, 2.5vw, 1.2rem)',
          fontFamily: 'var(--font-mono)',
          color: 'var(--text-secondary)',
          display: 'flex', alignItems: 'center', gap: 2, height: 32,
        }}>
          <span style={{ color: 'var(--accent-cyan)' }}>$</span>
          <span style={{ marginLeft: 8 }}>{displayed}</span>
          <span style={{
            display: 'inline-block',
            width: 2, height: '1.1em',
            background: 'var(--accent-violet)',
            marginLeft: 2,
            animation: 'blink 1s step-end infinite',
          }} />
        </div>

        <div style={{ marginTop: 22, display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
          <a
            href="mailto:youknowmeasrakesh@gmail.com"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '8px 12px',
              borderRadius: 8,
              background: 'rgba(255, 255, 255, 0.03)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              fontSize: 13,
              color: 'var(--text-primary)',
              fontFamily: 'var(--font-mono)',
              textDecoration: 'none',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.06)';
              e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.15)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.03)';
              e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)';
            }}
          >
            <span style={{ color: 'var(--accent-emerald)' }}>@</span>
            youknowmeasrakesh@gmail.com
          </a>

          <a
            href="/cv/Rakesh_Kumar_CV_Single_Page.pdf"
            download
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              fontSize: 13,
              color: 'var(--text-secondary)',
              fontFamily: 'var(--font-mono)',
              textDecoration: 'none',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.color = 'var(--text-primary)';
              e.currentTarget.style.transform = 'translateX(4px)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.color = 'var(--text-secondary)';
              e.currentTarget.style.transform = 'translateX(0)';
            }}
          >
            <span style={{ color: 'var(--accent-violet)' }}>→</span> Download Resume
          </a>
        </div>
      </div>
    </motion.div>
  );
}
