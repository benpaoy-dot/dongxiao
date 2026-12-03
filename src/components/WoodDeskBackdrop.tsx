import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { COLORS } from '../constants';

interface WoodDeskBackdropProps {
  /** 0..1 intensity of warm golden-neon finale glow */
  finaleGlow?: number;
}

export const WoodDeskBackdrop: React.FC<WoodDeskBackdropProps> = ({
  finaleGlow = 0,
}) => {
  const frame = useCurrentFrame();
  const breath = Math.sin(frame * 0.03) * 0.03;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.woodDark,
        overflow: 'hidden',
      }}
    >
      {/* Base warm wood gradient simulating an overhead tungsten studio spotlight */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `
            radial-gradient(ellipse 68% 58% at 50% 44%,
              rgba(138, 86, 36, ${0.78 + breath + finaleGlow * 0.14}) 0%,
              rgba(84, 49, 19, 0.85) 38%,
              rgba(38, 22, 9, 0.96) 72%,
              rgba(18, 10, 4, 1) 100%)
          `,
        }}
      />

      {/* Subtle wooden planks & fine horizontal wood grain */}
      <svg
        width="1920"
        height="1080"
        viewBox="0 0 1920 1080"
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.24,
          mixBlendMode: 'multiply',
        }}
      >
        <defs>
          <filter id="woodGrain">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.008 0.09"
              numOctaves="3"
              seed="7"
            />
            <feColorMatrix
              type="matrix"
              values="0.55 0 0 0 0.05  0.32 0 0 0 0.02  0.12 0 0 0 0  0 0 0 0.9 0"
            />
          </filter>
        </defs>
        <rect width="1920" height="1080" filter="url(#woodGrain)" />
        {/* Plank seams in subtle perspective */}
        <line x1="0" y1="210" x2="1920" y2="210" stroke="#120903" strokeWidth="2" opacity="0.4" />
        <line x1="0" y1="435" x2="1920" y2="435" stroke="#120903" strokeWidth="2" opacity="0.35" />
        <line x1="0" y1="680" x2="1920" y2="680" stroke="#120903" strokeWidth="2.5" opacity="0.4" />
        <line x1="0" y1="920" x2="1920" y2="920" stroke="#120903" strokeWidth="2.5" opacity="0.45" />
      </svg>

      {/* Warm spotlight halo + subtle Gemini 4 Neon cyan-gold aura on finale */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(circle at 50% 42%,
            rgba(255, 224, 166, ${0.14 + finaleGlow * 0.12}) 0%,
            rgba(60, 232, 245, ${finaleGlow * 0.08}) 36%,
            rgba(0, 0, 0, 0) 68%)`,
          pointerEvents: 'none',
        }}
      />

      {/* Cinematic warm corner vignette */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse 84% 82% at 50% 48%, transparent 52%, rgba(8, 4, 1, 0.72) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Subtle floating studio dust particles */}
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
        const x = ((i * 257 + frame * (0.25 + (i % 3) * 0.12)) % 1800) + 60;
        const y = 140 + ((i * 137) % 660) + Math.sin(frame * 0.03 + i) * 18;
        const op = interpolate(
          Math.sin(frame * 0.04 + i * 1.7),
          [-1, 1],
          [0.04, 0.18]
        );
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: x,
              top: y,
              width: 4 + (i % 3) * 2,
              height: 4 + (i % 3) * 2,
              borderRadius: '50%',
              backgroundColor: i % 3 === 0 ? '#FFE8B8' : '#C6F4FF',
              opacity: op,
              filter: 'blur(1px)',
              pointerEvents: 'none',
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};
