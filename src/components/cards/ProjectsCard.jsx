import { motion } from 'framer-motion';
import { FiExternalLink, FiGithub, FiStar } from 'react-icons/fi';

const PROJECTS = [
  {
    name: 'DocShield',
    desc: 'A high-performance file-sharing platform built with the MERN stack. Frontend utilizes React + Vite and Redux Toolkit for robust state management.',
    tech: ['React', 'Redux Toolkit', 'NodeJS', 'MongoDB'],
    github: 'https://github.com/thisisrakeshhhh/DocShield',
    live: 'https://docshieldproto.vercel.app',
    color: '#3b82f6',
    stars: 1,
  },
  {
    name: 'authchat',
    desc: 'Real-time Chatting application featuring instant messaging and authentication.',
    tech: ['React', 'Socket.io', 'NodeJS', 'Express'],
    github: 'https://github.com/thisisrakeshhhh/authchat',
    live: 'https://authchat-sigma.vercel.app',
    color: '#8b5cf6',
    stars: 1,
  },
  {
    name: 'Portfolio',
    desc: 'My personal portfolio website built with React, Vite, and Framer Motion. Featuring a premium Bento Grid design.',
    tech: ['React', 'Vite', 'Framer Motion', 'Vanilla CSS'],
    github: 'https://github.com/thisisrakeshhhh/portfolio-vite',
    live: 'https://myprofolio21.vercel.app',
    color: '#7c3aed',
    stars: 2,
  },
  {
    name: 'College OnTheGo',
    desc: 'The Freelancing Platform for College Website. Streamlines task management and collaboration.',
    tech: ['React', 'Vite', 'NodeJS', 'MongoDB'],
    github: 'https://github.com/thisisrakeshhhh/College_Managment_System',
    live: 'https://collegem.vercel.app',
    color: '#06b6d4',
    stars: 1,
  },
  {
    name: 'RoleBaseAuth API',
    desc: 'Role Base Authentication Backend logic Module with JWT and secure data management.',
    tech: ['NodeJS', 'Express', 'MongoDB', 'JWT'],
    github: 'https://github.com/thisisrakeshhhh/RoleBaseAuth_backend',
    live: 'https://role-base-auth-backend.vercel.app',
    color: '#f43f5e',
    stars: 0,
  },
  {
    name: 'Freelance Module',
    desc: 'Clean and efficient freelance management system with a focus on simplicity and performance.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/thisisrakeshhhh/freelance',
    live: 'https://collegemgs.vercel.app',
    color: '#10b981',
    stars: 0,
  },
];

export default function ProjectsCard() {
  return (
    <motion.div
      className="card col-span-2"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      style={{ minHeight: 'auto' }}
    >
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18,
      }}>
        <h3 style={{
          fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)',
          textTransform: 'uppercase', letterSpacing: '0.08em', fontFamily: 'var(--font-mono)',
        }}>
          Featured Projects
        </h3>
        <a
          href="https://github.com/thisisrakeshhhh"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            fontSize: 12, color: 'var(--accent-violet)', fontFamily: 'var(--font-mono)',
            display: 'flex', alignItems: 'center', gap: 4,
            transition: 'opacity 0.2s',
          }}
        >
          View all ↗
        </a>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {PROJECTS.map(({ name, desc, tech, github, live, color, stars }, i) => (
          <motion.div
            key={name}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 + i * 0.1 }}
            style={{
              padding: '14px 16px',
              borderRadius: 12,
              background: 'rgba(255,255,255,0.025)',
              border: '1px solid rgba(255,255,255,0.06)',
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
              transition: 'all 0.25s ease',
              position: 'relative',
              overflow: 'hidden',
            }}
            whileHover={{
              background: 'rgba(255,255,255,0.05)',
              borderColor: `${color}30`,
              x: 4,
            }}
          >
            <div style={{
              position: 'absolute', left: 0, top: '10%', bottom: '10%',
              width: 3, borderRadius: 99, background: color,
            }} />

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingLeft: 4 }}>
              <span style={{ fontWeight: 600, fontSize: 14, color: 'var(--text-primary)' }}>{name}</span>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <span style={{
                  display: 'flex', alignItems: 'center', gap: 4,
                  fontSize: 11, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)',
                }}>
                  <FiStar size={11} style={{ color: '#f59e0b' }} /> {stars}
                </span>
                <a href={github} target="_blank" rel="noopener noreferrer"
                  className="icon-btn" style={{ width: 28, height: 28, borderRadius: 7, fontSize: 13 }}>
                  <FiGithub />
                </a>
                <a href={live} target="_blank" rel="noopener noreferrer"
                  className="icon-btn" style={{ width: 28, height: 28, borderRadius: 7, fontSize: 13 }}>
                  <FiExternalLink />
                </a>
              </div>
            </div>

            <p style={{ fontSize: 12.5, color: 'var(--text-muted)', lineHeight: 1.5, paddingLeft: 4 }}>{desc}</p>

            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', paddingLeft: 4 }}>
              {tech.map(t => (
                <span key={t} style={{
                  fontSize: 10, padding: '2px 8px', borderRadius: 99,
                  background: `${color}15`, border: `1px solid ${color}30`,
                  color, fontFamily: 'var(--font-mono)',
                }}>{t}</span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
