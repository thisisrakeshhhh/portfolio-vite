import { motion, AnimatePresence } from 'framer-motion';
import { useAudio } from '../../hooks/useAudio';

function Waveform({ isPlaying }) {
  return (
    <div style={{ display: 'flex', gap: 2, alignItems: 'center', height: 24 }}>
      {Array.from({ length: 5 }).map((_, i) => (
        <motion.div
          key={i}
          style={{
            width: 3,
            background: 'linear-gradient(to top, #7c3aed, #06b6d4)',
            borderRadius: 99,
            transformOrigin: 'bottom',
          }}
          animate={isPlaying ? {
            height: ['4px', `${10 + i * 4}px`, '4px'],
            opacity: [0.5, 1, 0.5],
          } : {
            height: '4px',
            opacity: 0.3,
          }}
          transition={{
            duration: 0.6 + i * 0.15,
            repeat: Infinity,
            delay: i * 0.1,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}

export default function MusicPlayer() {
  const { isPlaying, volume, track, toggle, changeVolume } = useAudio();

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      style={{
        position: 'fixed',
        bottom: 24,
        right: 24,
        zIndex: 100,
        background: 'rgba(10, 10, 20, 0.9)',
        backdropFilter: 'blur(24px)',
        border: '1px solid rgba(255,255,255,0.1)',
        borderRadius: 16,
        padding: '12px 16px',
        display: 'flex',
        alignItems: 'center',
        gap: 14,
        boxShadow: '0 24px 64px rgba(0,0,0,0.6), 0 0 0 1px rgba(124,58,237,0.15)',
        minWidth: 260,
      }}
    >
      <motion.div
        animate={isPlaying ? { rotate: [0, 360] } : { rotate: 0 }}
        transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
        style={{
          width: 42, height: 42, borderRadius: '50%',
          background: 'linear-gradient(135deg, #7c3aed 0%, #06b6d4 50%, #f43f5e 100%)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 16, flexShrink: 0,
          boxShadow: isPlaying ? '0 0 20px rgba(124,58,237,0.5)' : 'none',
          transition: 'box-shadow 0.3s ease',
        }}
      >
        🎵
      </motion.div>

      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{
          fontSize: 12.5, fontWeight: 600, color: 'var(--text-primary)',
          whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
        }}>
          {track.title}
        </div>
        <div style={{ fontSize: 11, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', marginBottom: 4 }}>
          {track.artist}
        </div>
        <Waveform isPlaying={isPlaying} />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={toggle}
          style={{
            width: 36, height: 36, borderRadius: '50%',
            background: isPlaying
              ? 'linear-gradient(135deg, #7c3aed, #06b6d4)'
              : 'rgba(255,255,255,0.08)',
            border: '1px solid rgba(255,255,255,0.1)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer',
            color: 'white',
            fontSize: 14,
            boxShadow: isPlaying ? '0 0 20px rgba(124,58,237,0.4)' : 'none',
            transition: 'all 0.2s ease',
          }}
        >
          {isPlaying ? '⏸' : '▶'}
        </motion.button>

        <input
          type="range"
          min="0"
          max="1"
          step="0.05"
          value={volume}
          onChange={e => changeVolume(parseFloat(e.target.value))}
          style={{
            width: 60,
            height: 3,
            cursor: 'pointer',
            accentColor: '#7c3aed',
            appearance: 'auto',
          }}
        />
      </div>
    </motion.div>
  );
}
