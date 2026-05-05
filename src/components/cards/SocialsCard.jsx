import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiTwitter, FiMail, FiInstagram } from 'react-icons/fi';
import { SiLeetcode } from 'react-icons/si';

const SOCIALS = [
  { Icon: FiGithub, label: 'GitHub', href: 'https://github.com/thisisrakeshhhh', color: '#e2e8f0' },
  { Icon: FiLinkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/rakesh-kumar-641958256/r', color: '#0A66C2' },
  { Icon: FiTwitter, label: 'Twitter', href: 'https://twitter.com/thisisrakeshhhh', color: '#1DA1F2' },
  { Icon: FiMail, label: 'Email', href: 'mailto:youknowmeasrakesh@gmail.com?subject=Hello Rakesh&body=I saw your portfolio', color: '#10b981' },
];

export default function SocialsCard() {
  return (
    <motion.div
      className="card"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      style={{
        gridColumn: 'span 1',
        minHeight: 180,
        position: 'relative',
        background: 'rgba(255, 255, 255, 0.02)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        border: '1px solid rgba(255, 255, 255, 0.05)',
        boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.3)',
        overflow: 'hidden',
      }}
    >
      <div style={{
        position: 'absolute',
        top: -50,
        right: -50,
        width: 150,
        height: 150,
        background: 'radial-gradient(circle, rgba(124, 58, 237, 0.15) 0%, transparent 70%)',
        filter: 'blur(30px)',
        zIndex: 0,
        pointerEvents: 'none',
      }} />

      <h3 style={{
        position: 'relative',
        zIndex: 1,
        fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)',
        textTransform: 'uppercase', letterSpacing: '0.08em',
        fontFamily: 'var(--font-mono)', marginBottom: 18,
      }}>
        Find me on
      </h3>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, position: 'relative', zIndex: 1 }}>
        {SOCIALS.map(({ Icon, label, href, color }, i) => (
          <motion.a
            key={label}
            href={href}
            target={href.startsWith('mailto:') ? "_self" : "_blank"}
            rel={href.startsWith('mailto:') ? undefined : "noopener noreferrer"}
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 + i * 0.07 }}
            style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '10px 14px', borderRadius: 12,
              background: 'rgba(255, 255, 255, 0.03)',
              border: '1px solid rgba(255, 255, 255, 0.04)',
              cursor: 'pointer', textDecoration: 'none',
              boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.05), 0 2px 4px rgba(0, 0, 0, 0.1)',
              transition: 'all 0.3s cubic-bezier(0.25, 1, 0.5, 1)',
            }}
            whileHover={{
              background: `linear-gradient(90deg, rgba(255, 255, 255, 0.06) 0%, ${color}15 100%)`,
              borderColor: `${color}40`,
              boxShadow: `0 4px 15px ${color}20`,
              x: 6,
            }}
          >
            <div style={{
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              width: 30, height: 30, borderRadius: 8,
              background: `${color}15`,
              border: `1px solid ${color}30`,
            }}>
              <Icon style={{ fontSize: 16, color, flexShrink: 0 }} />
            </div>

            <span style={{ fontSize: 14, color: 'var(--text-primary)', fontWeight: 500 }}>{label}</span>
            <span style={{ marginLeft: 'auto', fontSize: 15, color: `${color}a0`, transition: 'color 0.2s' }}>↗</span>
          </motion.a>
        ))}
      </div>
    </motion.div>
  );
}
