import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiTwitter, FiMail, FiInstagram } from 'react-icons/fi';
import { SiLeetcode } from 'react-icons/si';

const SOCIALS = [
  { Icon: FiGithub, label: 'GitHub', href: 'https://github.com/thisisrakeshhhh', color: '#e2e8f0' },
  { Icon: FiLinkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/rakesh-kumar-641958256/r', color: '#0A66C2' },
  { Icon: FiTwitter, label: 'Twitter', href: 'https://twitter.com/thisisrakeshhhh', color: '#1DA1F2' },
  { Icon: FiMail, label: 'Email', href: 'mailto:youknowmeasrakesh@gmail.com', color: '#10b981' },
];

export default function SocialsCard() {
  return (
    <motion.div
      className="card"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      style={{ gridColumn: 'span 1', minHeight: 180 }}
    >
      <h3 style={{
        fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)',
        textTransform: 'uppercase', letterSpacing: '0.08em',
        fontFamily: 'var(--font-mono)', marginBottom: 18,
      }}>
        Find me on
      </h3>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {SOCIALS.map(({ Icon, label, href, color }, i) => (
          <motion.a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 + i * 0.07 }}
            style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '9px 12px', borderRadius: 10,
              background: 'rgba(255,255,255,0.025)',
              border: '1px solid rgba(255,255,255,0.05)',
              cursor: 'pointer', textDecoration: 'none',
              transition: 'all 0.2s ease',
            }}
            whileHover={{
              background: `${color}12`,
              borderColor: `${color}35`,
              x: 4,
            }}
          >
            <Icon style={{ fontSize: 16, color, flexShrink: 0 }} />
            <span style={{ fontSize: 13, color: 'var(--text-secondary)', fontWeight: 500 }}>{label}</span>
            <span style={{ marginLeft: 'auto', fontSize: 12, color: 'var(--text-muted)' }}>↗</span>
          </motion.a>
        ))}
      </div>
    </motion.div>
  );
}
