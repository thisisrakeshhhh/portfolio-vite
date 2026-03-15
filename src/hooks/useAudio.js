import { useState, useRef, useEffect, useCallback } from 'react';
import { Howl } from 'howler';

const TRACKS = [
  {
    title: 'Midnight Lofi',
    artist: 'Portfolio Vibes',
    src: '/music/music.m4a',
  }
];

export function useAudio() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.4);
  const [currentTrack] = useState(0);
  const soundRef = useRef(null);

  useEffect(() => {
    if (!soundRef.current) {
      soundRef.current = new Howl({
        src: [TRACKS[currentTrack].src],
        html5: true,
        loop: true,
        volume: volume,
        onplay: () => setIsPlaying(true),
        onpause: () => setIsPlaying(false),
        onstop: () => setIsPlaying(false),
        onend: () => setIsPlaying(false),
      });
    }

    return () => {
      if (soundRef.current) {
        soundRef.current.unload();
      }
    };
  }, [currentTrack]);

  const play = useCallback(() => {
    if (soundRef.current) {
      soundRef.current.play();
    }
  }, []);

  const pause = useCallback(() => {
    if (soundRef.current) {
      soundRef.current.pause();
    }
  }, []);

  const toggle = useCallback(() => {
    if (isPlaying) {
      pause();
    } else {
      play();
    }
  }, [isPlaying, play, pause]);

  const changeVolume = useCallback((val) => {
    setVolume(val);
    if (soundRef.current) {
      soundRef.current.volume(val);
    }
  }, []);

  return {
    isPlaying,
    volume,
    track: TRACKS[currentTrack],
    toggle,
    changeVolume,
  };
}

