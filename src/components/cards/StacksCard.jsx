import { motion } from 'framer-motion';
import {
  SiReact, SiNodedotjs, SiMongodb, SiExpress, SiJavascript,
  SiGit, SiGithub, SiPython,
  SiTailwindcss, SiFirebase, SiFigma, SiNextdotjs, SiMysql
} from 'react-icons/si';

const STACKS = [
  { Icon: SiReact, name: 'React', color: '#61DAFB' },
  { Icon: SiNodedotjs, name: 'Node.js', color: '#339933' },
  { Icon: SiMongodb, name: 'MongoDB', color: '#47A248' },
  { Icon: SiExpress, name: 'Express', color: '#e2e8f0' },
  { Icon: SiJavascript, name: 'JavaScript', color: '#F7DF1E' },
  { Icon: SiNextdotjs, name: 'Next.js', color: '#e2e8f0' },
  { Icon: SiPython, name: 'Python', color: '#3776AB' },
  { Icon: SiTailwindcss, name: 'Tailwind', color: '#06B6D4' },
  { Icon: SiGit, name: 'Git', color: '#F05032' },
  { Icon: SiMysql, name: 'SQL', color: '#ff7a28ff' },
  { Icon: SiFigma, name: 'Figma', color: '#F24E1E' },
  { Icon: SiGithub, name: 'GitHub', color: '#e2e8f0' },
];

export default function StacksCard() {
  return (
    <motion.div
      className="card"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      style={{ gridColumn: 'span 1', minHeight: 200 }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
        <h3 style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.08em', fontFamily: 'var(--font-mono)' }}>
          Tech Stack
        </h3>
        <span className="tag">12 tools</span>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: 10,
      }}>
        {STACKS.map(({ Icon, name, color }, i) => (
          <motion.div
            key={name}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 + i * 0.04, duration: 0.3 }}
            title={name}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 4,
              padding: '10px 6px',
              borderRadius: 10,
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.05)',
              cursor: 'default',
              transition: 'all 0.25s ease',
            }}
            whileHover={{
              background: 'rgba(255,255,255,0.07)',
              borderColor: `${color}40`,
              y: -3,
              boxShadow: `0 8px 24px ${color}20`,
            }}
          >
            <Icon style={{ fontSize: 20, color, flexShrink: 0 }} />
            <span style={{ fontSize: 9, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', textAlign: 'center', lineHeight: 1.2 }}>
              {name}
            </span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
