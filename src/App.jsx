import { useState } from 'react';
import BentoGrid from './components/BentoGrid/BentoGrid';
import MusicPlayer from './components/MusicPlayer/MusicPlayer';
import Modal from './components/Modal/Modal';

export default function App() {
  const [activeModal, setActiveModal] = useState(null);

  const closeModal = () => setActiveModal(null);

  return (
    <>
      <div className="noise-overlay" />

      <header style={{
        width: '100%',
        maxWidth: 1000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 24,
        padding: '0 4px',
      }}>
        <div style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 13,
          color: 'var(--text-muted)',
          display: 'flex',
          alignItems: 'center',
          gap: 8,
        }}>
          <span style={{
            width: 8, height: 8, borderRadius: '50%',
            background: 'var(--accent-violet)',
            boxShadow: '0 0 8px var(--accent-violet)',
          }} />
          rakeshkumar
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          {['About', 'Work', 'Contact'].map(item => (
            <button
              key={item}
              onClick={() => setActiveModal(item.toLowerCase())}
              style={{
                fontSize: 12,
                color: 'var(--text-muted)',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                fontFamily: 'var(--font-mono)',
                padding: '4px 10px',
                borderRadius: 6,
                transition: 'color 0.2s',
              }}
              onMouseEnter={e => e.target.style.color = 'var(--text-primary)'}
              onMouseLeave={e => e.target.style.color = 'var(--text-muted)'}
            >
              {item}
            </button>
          ))}
          <a
            href="/cv/Rakesh_Kumar_CV_Single_Page.pdf"
            download
            style={{
              fontSize: 12,
              color: 'var(--accent-violet)',
              fontFamily: 'var(--font-mono)',
              padding: '4px 10px',
              borderRadius: 6,
              background: 'rgba(124, 58, 237, 0.1)',
              border: '1px solid rgba(124, 58, 237, 0.2)',
              textDecoration: 'none',
              transition: 'all 0.2s',
            }}
            onMouseEnter={e => {
              e.target.style.background = 'rgba(124, 58, 237, 0.2)';
              e.target.style.color = '#a78bfa';
            }}
            onMouseLeave={e => {
              e.target.style.background = 'rgba(124, 58, 237, 0.1)';
              e.target.style.color = 'var(--accent-violet)';
            }}
          >
            CV ↓
          </a>
        </div>
      </header>

      <main style={{ width: '100%', maxWidth: 1000 }}>
        <BentoGrid />
      </main>

      <MusicPlayer />

      <footer style={{
        marginTop: 32,
        textAlign: 'center',
        fontSize: 11,
        color: 'var(--text-muted)',
        fontFamily: 'var(--font-mono)',
      }}>
        Built with ⚡ React Vite · © 2025 Rakesh Kumar
      </footer>

      <Modal
        isOpen={activeModal === 'about'}
        onClose={closeModal}
        title="About Me"
      >
        <p>
          I'm Rakesh Kumar, a passionate Full Stack Developer with a deep love for building premium digital experiences.
          Currently focusing on the MERN stack and modern UI/UX principles.
        </p>
        <p style={{ marginTop: 16 }}>
          I believe in writing clean, scalable code and always keeping the user at the center of my design process.
        </p>
        <div style={{ marginTop: 24 }}>
          <a
            href="/cv/Rakesh_Kumar_CV_Single_Page.pdf"
            download
            className="tag"
            style={{
              padding: '10px 20px',
              fontSize: 13,
              background: 'var(--accent-violet)',
              color: 'white',
              border: 'none',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              boxShadow: '0 8px 16px rgba(124,58,237,0.25)',
            }}
          >
            Download Full CV ↓
          </a>
        </div>
      </Modal>

      <Modal
        isOpen={activeModal === 'work'}
        onClose={closeModal}
        title="My Work"
      >
        <p>
          I've worked on a diverse range of projects, from complex real-time applications to sleek portfolio websites.
          My expertise lies in React, Node.js, and crafting smooth animations with Framer Motion.
        </p>
        <p style={{ marginTop: 16 }}>
          Explore my featured projects in the grid below to see my work in action!
        </p>
      </Modal>

      <Modal
        isOpen={activeModal === 'contact'}
        onClose={closeModal}
        title="Contact"
      >
        <p>
          I'm always open to new opportunities and collaborations. Whether you have a project in mind or just want to say hello,
          feel free to reach out to me!
        </p>
        <div style={{ marginTop: 24, display: 'flex', gap: 12 }}>
          <a href="mailto:youknowmeasrakesh@gmail.com" className="tag" style={{ padding: '8px 16px' }}>Email ↗</a>
          <a href="https://github.com/thisisrakeshhhh" target="_blank" rel="noopener noreferrer" className="tag" style={{ padding: '8px 16px' }}>GitHub ↗</a>
        </div>
      </Modal>
    </>
  );
}
