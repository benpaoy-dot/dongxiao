import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, SANS_STACK, SUBTITLES } from '../constants';

export const PaperSubtitle: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const active = SUBTITLES.find((c) => frame >= c.start && frame <= c.end);
  if (!active) return null;

  const localFrame = frame - active.start;
  const remaining = active.end - frame;

  const enter = spring({
    frame: localFrame,
    fps,
    config: { damping: 16, stiffness: 220, mass: 0.7 },
  });

  const exitOpacity = interpolate(remaining, [0, 5], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const opacity = Math.min(enter, exitOpacity);
  const translateY = interpolate(enter, [0, 1], [16, 0]);
  const rotate = Math.sin(active.start * 0.37) * 0.45;

  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 42,
        display: 'flex',
        justifyContent: 'center',
        pointerEvents: 'none',
        zIndex: 90,
      }}
    >
      <div
        style={{
          position: 'relative',
          opacity,
          transform: `translateY(${translateY}px) rotate(${rotate}deg)`,
          filter: 'drop-shadow(0 12px 22px rgba(0, 0, 0, 0.58))',
        }}
      >
        {/* Torn paper strip matching reference video */}
        <div
          style={{
            position: 'relative',
            padding: '15px 42px 16px',
            backgroundColor: COLORS.paperCream,
            backgroundImage:
              'linear-gradient(180deg, rgba(255,255,255,0.45) 0%, rgba(226,208,176,0.22) 100%)',
            clipPath:
              'polygon(1.2% 4%, 98.8% 1%, 100% 34%, 98.5% 58%, 99.6% 94%, 1.5% 98%, 0% 62%, 1.4% 34%)',
            borderTop: '1px solid rgba(255,255,255,0.65)',
          }}
        >
          <span
            style={{
              fontFamily: SANS_STACK,
              fontSize: 34,
              fontWeight: 800,
              letterSpacing: '0.03em',
              color: COLORS.inkDark,
              whiteSpace: 'nowrap',
            }}
          >
            {active.text}
          </span>
        </div>
      </div>
    </div>
  );
};
