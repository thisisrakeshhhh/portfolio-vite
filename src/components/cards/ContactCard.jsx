import { motion } from 'framer-motion';
import { FiMessageSquare } from 'react-icons/fi';
import { SiWhatsapp } from 'react-icons/si';

export default function ContactCard() {
  return (
    <motion.div
      className="card"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
      style={{
        gridColumn: 'span 1',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        gap: 16,
        background: 'linear-gradient(135deg, rgba(37,211,102,0.05) 0%, rgba(6,182,212,0.05) 100%)',
        minHeight: 180,
      }}
    >
      <div style={{
        width: 56, height: 56, borderRadius: 16,
        background: 'rgba(37,211,102,0.1)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 24, color: '#25D366',
        marginBottom: 4,
      }}>
        <SiWhatsapp />
      </div>

      <div>
        <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 4 }}>Let's build something!</h3>
        <p style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.5 }}>
          Have a cool project in mind? Message me over WhatsApp and let's chat.
        </p>
      </div>

      <motion.a
        href="https://wa.me/91XXXXXXXXXX" 
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        style={{
          padding: '10px 24px',
          borderRadius: 12,
          background: '#25D366',
          color: 'white',
          textDecoration: 'none',
          fontSize: 14,
          fontWeight: 600,
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          boxShadow: '0 8px 16px rgba(37,211,102,0.25)',
        }}
      >
        Message me <SiWhatsapp />
      </motion.a>
    </motion.div>
  );
}
