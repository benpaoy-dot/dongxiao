import React from 'react';
import { interpolate, spring, useVideoConfig } from 'remotion';
import { COLORS, PILLARS, PillarItem, SANS_STACK } from '../constants';

interface PillarCardsProps {
  /** Frame when cards begin popping up */
  appearStartFrame: number;
  /** Current absolute frame */
  frame: number;
  /** Stagger interval in frames */
  stagger?: number;
  /** Optional frame when checkmarks start stamping (or 'always') */
  checkStartFrame?: number | 'always';
  /** Vertical offset or scale override */
  yOffset?: number;
  scale?: number;
}

const PillarIcon: React.FC<{ icon: PillarItem['icon']; color: string }> = ({
  icon,
  color,
}) => {
  switch (icon) {
    case 'brain':
      return (
        <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
          <circle cx="13" cy="13" r="9.5" stroke={color} strokeWidth="2.2" />
          <path d="M5.5 13 H20.5 M13 3.5 V22.5" stroke={color} strokeWidth="1.6" />
          <ellipse cx="13" cy="13" rx="4.5" ry="9.5" stroke={color} strokeWidth="1.6" />
        </svg>
      );
    case 'window':
      return (
        <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
          <path
            d="M6.5 4.5 H19.5 L14.5 13 L19.5 21.5 H6.5 L11.5 13 L6.5 4.5 Z"
            stroke={color}
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'bolt':
      return (
        <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
          <path
            d="M15 3 L6.5 14 H13 L11 23 L19.5 12 H13 L15 3 Z"
            stroke={color}
            strokeWidth="2.1"
            strokeLinejoin="round"
            fill={`${color}22`}
          />
        </svg>
      );
    case 'prism':
      return (
        <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
          <polygon
            points="13,4 22,20.5 4,20.5"
            stroke={color}
            strokeWidth="2.1"
            strokeLinejoin="round"
            fill={`${color}20`}
          />
          <line x1="13" y1="4" x2="13" y2="20.5" stroke={color} strokeWidth="1.6" />
        </svg>
      );
    case 'swarm':
      return (
        <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
          <circle cx="13" cy="6" r="3" stroke={color} strokeWidth="2" />
          <circle cx="6" cy="19" r="3" stroke={color} strokeWidth="2" />
          <circle cx="20" cy="19" r="3" stroke={color} strokeWidth="2" />
          <path d="M11.5 8.8 L7.5 16.2 M14.5 8.8 L18.5 16.2 M9 19 H17" stroke={color} strokeWidth="1.8" />
        </svg>
      );
  }
};

export const PillarCards: React.FC<PillarCardsProps> = ({
  appearStartFrame,
  frame,
  stagger = 9,
  checkStartFrame,
  yOffset = 0,
  scale = 1,
}) => {
  const { fps } = useVideoConfig();

  // Gentle perspective arc matching reference video's 5 bottom cards
  const layout = [
    { x: -456, y: 8, rotZ: 5, rotY: 12 },
    { x: -228, y: 18, rotZ: 2.2, rotY: 5 },
    { x: 0, y: 22, rotZ: 0, rotY: 0 },
    { x: 228, y: 18, rotZ: -2.2, rotY: -5 },
    { x: 456, y: 8, rotZ: -5, rotY: -12 },
  ];

  return (
    <div
      style={{
        position: 'absolute',
        left: '50%',
        top: 760 + yOffset,
        width: 0,
        height: 0,
        transform: `scale(${scale})`,
        zIndex: 45,
      }}
    >
      {PILLARS.map((pillar, i) => {
        const local = frame - (appearStartFrame + i * stagger);
        if (local < 0) return null;

        const pop = spring({
          frame: local,
          fps,
          config: { damping: 12, stiffness: 210, mass: 0.75 },
        });

        const flipAngle = interpolate(pop, [0, 1], [86, 0]);
        const pos = layout[i];

        // Checkmark logic
        let checkProgress = 0;
        if (checkStartFrame === 'always') {
          checkProgress = 1;
        } else if (typeof checkStartFrame === 'number') {
          const checkLocal = frame - (checkStartFrame + i * 10);
          if (checkLocal >= 0) {
            checkProgress = spring({
              frame: checkLocal,
              fps,
              config: { damping: 11, stiffness: 280 },
            });
          }
        }

        return (
          <div
            key={pillar.id}
            style={{
              position: 'absolute',
              left: pos.x - 102,
              top: pos.y - 44,
              width: 204,
              height: 86,
              transformOrigin: 'bottom center',
              transform: `perspective(800px) rotateX(${flipAngle}deg) rotateY(${pos.rotY}deg) rotateZ(${pos.rotZ}deg)`,
              opacity: interpolate(pop, [0, 0.25], [0, 1], {
                extrapolateRight: 'clamp',
              }),
              filter: 'drop-shadow(0 16px 18px rgba(0,0,0,0.58))',
            }}
          >
            {/* Cardstock body */}
            <div
              style={{
                width: '100%',
                height: '100%',
                backgroundColor: COLORS.paperCream,
                backgroundImage:
                  'linear-gradient(180deg, rgba(255,255,255,0.5) 0%, rgba(223,205,172,0.28) 100%)',
                border: '1.5px solid #D3C2A3',
                borderBottom: `8px solid ${pillar.color}`,
                borderRadius: '4px 4px 2px 2px',
                boxSizing: 'border-box',
                padding: '10px 14px',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                position: 'relative',
              }}
            >
              <div style={{ flexShrink: 0 }}>
                <PillarIcon icon={pillar.icon} color={pillar.color} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <div
                  style={{
                    fontFamily: SANS_STACK,
                    fontSize: 22,
                    fontWeight: 800,
                    color: COLORS.inkDark,
                    lineHeight: 1.15,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {pillar.label}
                </div>
                <div
                  style={{
                    fontFamily: SANS_STACK,
                    fontSize: 13,
                    fontWeight: 700,
                    color: pillar.color,
                    letterSpacing: '0.02em',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {pillar.sub}
                </div>
              </div>

              {/* Small color index tab peeking underneath */}
              <div
                style={{
                  position: 'absolute',
                  left: '50%',
                  bottom: -14,
                  transform: 'translateX(-50%)',
                  width: 58,
                  height: 7,
                  backgroundColor: pillar.color,
                  borderRadius: '0 0 4px 4px',
                }}
              />

              {/* Red Checkmark Stamp */}
              {checkProgress > 0.01 && (
                <div
                  style={{
                    position: 'absolute',
                    right: -12,
                    top: -18,
                    transform: `scale(${interpolate(checkProgress, [0, 1], [2.1, 1])}) rotate(-8deg)`,
                    opacity: checkProgress,
                    filter: 'drop-shadow(0 3px 6px rgba(0,0,0,0.45))',
                  }}
                >
                  <svg width="38" height="38" viewBox="0 0 38 38" fill="none">
                    <path
                      d="M6 20 L15 29 L33 9"
                      stroke={COLORS.stampRed}
                      strokeWidth="6.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};
