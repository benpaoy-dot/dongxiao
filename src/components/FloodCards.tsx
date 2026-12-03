import React from 'react';
import { interpolate } from 'remotion';

interface FloodCardsProps {
  /** 0..1 flood pouring out of Legacy box in Scene 10 */
  floodProgress: number;
  /** 0..1 blast outward when pop-up book opens in Scene 11 */
  blastProgress: number;
}

interface CardSeed {
  id: number;
  delay: number;
  targetX: number;
  targetY: number;
  rot: number;
  blastDirX: number;
  blastDirY: number;
  scale: number;
}

// Deterministic 42 bland grey output cards
const CARDS: CardSeed[] = Array.from({ length: 42 }, (_, i) => {
  const hash1 = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
  const r1 = hash1 - Math.floor(hash1);
  const hash2 = Math.sin(i * 39.346 + 11.135) * 43758.5453;
  const r2 = hash2 - Math.floor(hash2);
  const hash3 = Math.sin(i * 73.156 + 4.912) * 43758.5453;
  const r3 = hash3 - Math.floor(hash3);

  const targetX = 130 + r1 * 1620;
  const targetY = 390 + r2 * 450;
  const fromCenterX = targetX - 960;
  const blastDirX = (fromCenterX >= 0 ? 1 : -1) * (240 + r3 * 360);
  const blastDirY = 70 + r2 * 180;

  return {
    id: i,
    delay: (i / 42) * 0.65,
    targetX,
    targetY,
    rot: (r3 - 0.5) * 78,
    blastDirX,
    blastDirY,
    scale: 0.72 + r1 * 0.34,
  };
});

export const FloodCards: React.FC<FloodCardsProps> = ({
  floodProgress,
  blastProgress,
}) => {
  if (floodProgress <= 0.005) return null;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        zIndex: blastProgress > 0.08 ? 16 : 38,
      }}
    >
      {CARDS.map((card) => {
        const p = interpolate(
          floodProgress,
          [card.delay, Math.min(1, card.delay + 0.32)],
          [0, 1],
          { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
        );
        if (p <= 0.005) return null;

        // Arc out of the Legacy box (around x=330, y=540) to scattered desk positions
        const ease = 1 - Math.pow(1 - p, 3);
        const arcLift = Math.sin(Math.PI * p) * -190;
        const x =
          interpolate(ease, [0, 1], [320, card.targetX]) +
          card.blastDirX * blastProgress;
        const y =
          interpolate(ease, [0, 1], [540, card.targetY]) +
          arcLift +
          card.blastDirY * blastProgress;
        const rot =
          interpolate(ease, [0, 1], [-18, card.rot]) +
          blastProgress * (card.blastDirX > 0 ? 28 : -28);
        const opacity = interpolate(blastProgress, [0, 0.85], [0.94, 0.42], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });

        return (
          <div
            key={card.id}
            style={{
              position: 'absolute',
              left: x - 74,
              top: y - 48,
              width: 148,
              height: 94,
              backgroundColor: '#CBC3B5',
              border: '1.5px solid #9F978A',
              boxShadow: '0 8px 16px rgba(0,0,0,0.42)',
              transform: `rotate(${rot}deg) scale(${card.scale})`,
              opacity,
              padding: 9,
              boxSizing: 'border-box',
              display: 'flex',
              gap: 8,
              alignItems: 'center',
            }}
          >
            <div style={{ width: 62, height: 56, backgroundColor: '#A7A197', flexShrink: 0 }} />
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
              <div style={{ height: 5, width: '92%', backgroundColor: '#989288' }} />
              <div style={{ height: 5, width: '74%', backgroundColor: '#A9A399' }} />
              <div style={{ height: 5, width: '82%', backgroundColor: '#B5AFA6' }} />
            </div>
          </div>
        );
      })}
    </div>
  );
};
