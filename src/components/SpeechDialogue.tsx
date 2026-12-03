import React from 'react';
import { interpolate, spring, useVideoConfig } from 'remotion';
import { COLORS, FONT_STACK, PILLARS, SANS_STACK } from '../constants';

interface SpeechDialogueProps {
  /** Frame relative to Scene 2 start (0..150) */
  localFrame: number;
}

const BubbleIcon: React.FC<{ kind: string }> = ({ kind }) => {
  switch (kind) {
    case 'brain':
      return (
        <svg width="42" height="42" viewBox="0 0 42 42" fill="none">
          <circle cx="21" cy="21" r="13" stroke="#FFF7E8" strokeWidth="2.6" />
          <path d="M12 21 H30 M21 8 V34" stroke="#FFF7E8" strokeWidth="2" opacity="0.85" />
          <ellipse cx="21" cy="21" rx="6.5" ry="13" stroke="#FFF7E8" strokeWidth="2" />
        </svg>
      );
    case 'bolt':
      return (
        <svg width="42" height="42" viewBox="0 0 42 42" fill="none">
          <path
            d="M24 6 L11 23 H21 L18 36 L31 19 H21 L24 6 Z"
            stroke="#FFF7E8"
            strokeWidth="2.6"
            strokeLinejoin="round"
            fill="rgba(255,247,232,0.18)"
          />
        </svg>
      );
    case 'swarm':
      return (
        <svg width="42" height="42" viewBox="0 0 42 42" fill="none">
          <circle cx="21" cy="11" r="4.5" stroke="#FFF7E8" strokeWidth="2.5" />
          <circle cx="11" cy="30" r="4.5" stroke="#FFF7E8" strokeWidth="2.5" />
          <circle cx="31" cy="30" r="4.5" stroke="#FFF7E8" strokeWidth="2.5" />
          <path d="M18.5 15 L13.5 26 M23.5 15 L28.5 26 M15.5 30 H26.5" stroke="#FFF7E8" strokeWidth="2.2" />
        </svg>
      );
    case 'window':
      return (
        <svg width="42" height="42" viewBox="0 0 42 42" fill="none">
          <path
            d="M12 9 H30 L23 21 L30 33 H12 L19 21 L12 9 Z"
            stroke="#FFF7E8"
            strokeWidth="2.6"
            strokeLinejoin="round"
            fill="rgba(255,247,232,0.16)"
          />
        </svg>
      );
    default:
      return (
        <svg width="42" height="42" viewBox="0 0 42 42" fill="none">
          <polygon
            points="21,8 34,31 8,31"
            stroke="#FFF7E8"
            strokeWidth="2.6"
            strokeLinejoin="round"
            fill="rgba(255,247,232,0.16)"
          />
          <line x1="21" y1="8" x2="21" y2="31" stroke="#FFF7E8" strokeWidth="2" opacity="0.7" />
        </svg>
      );
  }
};

export const SpeechDialogue: React.FC<SpeechDialogueProps> = ({ localFrame }) => {
  const { fps } = useVideoConfig();

  // Bubbles appear on left (Developer) and right (Gemini 4 Neon)
  const bubbles = [
    { side: 'left', y: 495, color: COLORS.tabs.green, icon: 'brain', delay: 12 },
    { side: 'right', y: 495, color: COLORS.tabs.amber, icon: 'window', delay: 24 },
    { side: 'left', y: 370, color: COLORS.tabs.coral, icon: 'bolt', delay: 36 },
    { side: 'right', y: 370, color: COLORS.tabs.blue, icon: 'prism', delay: 48 },
    { side: 'left', y: 248, color: COLORS.tabs.purple, icon: 'swarm', delay: 60 },
  ];

  // Bubbles fade/retract as sheets sweep in (frames 76..92)
  const bubbleRetract = interpolate(localFrame, [76, 94], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Navy cover flips down over the lower half (frames 100..124)
  const coverClose = spring({
    frame: Math.max(0, localFrame - 100),
    fps,
    config: { damping: 16, stiffness: 150 },
  });
  const coverAngle = interpolate(coverClose, [0, 1], [-178, 0]);

  // Tent cards gently fade out right at end of Scene 2
  const tentOpacity = interpolate(localFrame, [136, 148], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      {/* Left Tent Card: 开发者 */}
      <div
        style={{
          position: 'absolute',
          left: 120,
          top: 635,
          opacity: tentOpacity,
          transform: 'perspective(700px) rotateY(14deg) rotateX(12deg)',
          filter: 'drop-shadow(12px 18px 22px rgba(0,0,0,0.6))',
        }}
      >
        <div
          style={{
            width: 224,
            height: 118,
            backgroundColor: COLORS.paperCream,
            borderBottom: `8px solid ${COLORS.tabs.amber}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: FONT_STACK,
            fontSize: 44,
            fontWeight: 800,
            color: COLORS.inkDark,
            letterSpacing: '0.08em',
          }}
        >
          开发者
        </div>
      </div>

      {/* Right Tent Card: ✦ Gemini 4 Neon */}
      <div
        style={{
          position: 'absolute',
          right: 110,
          top: 635,
          opacity: tentOpacity,
          transform: 'perspective(700px) rotateY(-14deg) rotateX(12deg)',
          filter: 'drop-shadow(-12px 18px 22px rgba(0,0,0,0.6))',
        }}
      >
        <div
          style={{
            width: 266,
            height: 118,
            backgroundColor: COLORS.paperCream,
            borderBottom: `8px solid ${COLORS.tabs.blue}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 10,
            fontFamily: SANS_STACK,
            fontSize: 28,
            fontWeight: 800,
            color: COLORS.navyCover,
          }}
        >
          <span style={{ color: '#2B6CB0', fontSize: 32 }}>✦</span>
          <span>Gemini 4 Neon</span>
        </div>
      </div>

      {/* Floating Paper-Cutout Speech Bubbles */}
      {bubbles.map((b, idx) => {
        const pop = spring({
          frame: Math.max(0, localFrame - b.delay),
          fps,
          config: { damping: 12, stiffness: 210 },
        });
        const sc = pop * bubbleRetract;
        if (sc <= 0.01) return null;
        const isLeft = b.side === 'left';
        return (
          <div
            key={idx}
            style={{
              position: 'absolute',
              left: isLeft ? 165 + (idx % 2) * 26 : undefined,
              right: isLeft ? undefined : 175,
              top: b.y,
              transform: `scale(${sc}) rotate(${isLeft ? -5 : 5}deg)`,
              transformOrigin: isLeft ? 'bottom left' : 'bottom right',
              filter: 'drop-shadow(18px 24px 16px rgba(0,0,0,0.52))',
            }}
          >
            <div
              style={{
                width: 148,
                height: 102,
                borderRadius: '50%',
                backgroundColor: b.color,
                border: `5px solid ${COLORS.paperCream}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
              }}
            >
              <BubbleIcon kind={b.icon} />
              {/* Speech tail */}
              <div
                style={{
                  position: 'absolute',
                  bottom: -14,
                  left: isLeft ? 28 : undefined,
                  right: isLeft ? undefined : 28,
                  width: 26,
                  height: 26,
                  backgroundColor: b.color,
                  borderRight: `4px solid ${COLORS.paperCream}`,
                  borderBottom: `4px solid ${COLORS.paperCream}`,
                  transform: isLeft ? 'rotate(38deg)' : 'rotate(52deg)',
                }}
              />
            </div>
          </div>
        );
      })}

      {/* Flat Open Book Base in Center Perspective */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: 390,
          width: 1020,
          height: 410,
          transform: 'translateX(-50%) perspective(1150px) rotateX(48deg)',
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Book shadow on wooden desk */}
        <div
          style={{
            position: 'absolute',
            inset: -14,
            backgroundColor: 'rgba(6,3,0,0.68)',
            filter: 'blur(18px)',
            transform: 'translateY(22px)',
          }}
        />

        {/* Upper page half (only visible before cover closes) */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            width: '100%',
            height: 200,
            backgroundColor: COLORS.paperCream,
            border: `10px solid ${COLORS.navyCover}`,
            borderBottom: `4px solid ${COLORS.navyDeep}`,
            boxSizing: 'border-box',
            opacity: interpolate(coverClose, [0.45, 0.75], [1, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
          }}
        />

        {/* Lower page half */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 200,
            width: '100%',
            height: 210,
            backgroundColor: COLORS.paperCream,
            border: `10px solid ${COLORS.navyCover}`,
            borderTop: `4px solid ${COLORS.navyDeep}`,
            boxSizing: 'border-box',
            overflow: 'visible',
          }}
        >
          {/* Five colored paper sheets sweeping onto the lower half */}
          {PILLARS.map((pillar, i) => {
            const sheetSpring = spring({
              frame: Math.max(0, localFrame - (80 + i * 6)),
              fps,
              config: { damping: 17, stiffness: 160 },
            });
            const angle = interpolate(sheetSpring, [0, 1], [-175, 0]);
            const visible = localFrame >= 80 + i * 6;
            if (!visible) return null;
            return (
              <div
                key={pillar.id}
                style={{
                  position: 'absolute',
                  left: 10,
                  right: 10,
                  top: 6,
                  bottom: 10 + (4 - i) * 7,
                  backgroundColor: pillar.color,
                  transformOrigin: 'top center',
                  transform: `rotateX(${angle}deg)`,
                  boxShadow: '0 4px 10px rgba(0,0,0,0.28)',
                  borderRadius: 2,
                }}
              />
            );
          })}

          {/* 5 colored protruding index tabs along bottom edge */}
          {PILLARS.map((pillar, i) => {
            const tabReveal = spring({
              frame: Math.max(0, localFrame - (84 + i * 5)),
              fps,
              config: { damping: 16, stiffness: 200 },
            });
            return (
              <div
                key={pillar.id}
                style={{
                  position: 'absolute',
                  left: 68 + i * 195,
                  bottom: -24 * tabReveal,
                  width: 76,
                  height: 22,
                  backgroundColor: pillar.color,
                  borderRadius: '0 0 6px 6px',
                  boxShadow: '0 6px 10px rgba(0,0,0,0.45)',
                  opacity: tabReveal,
                }}
              />
            );
          })}
        </div>

        {/* Deep Navy Embossed Cover closing smoothly onto lower half */}
        {localFrame >= 98 && (
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 200,
              width: '100%',
              height: 210,
              backgroundColor: COLORS.navyCover,
              backgroundImage:
                'linear-gradient(180deg, #1B395E 0%, #132844 65%, #0E1F36 100%)',
              border: '3px solid #284E7D',
              boxSizing: 'border-box',
              transformOrigin: 'top center',
              transform: `translateZ(14px) rotateX(${coverAngle}deg)`,
              backfaceVisibility: 'hidden',
              boxShadow: '0 18px 34px rgba(0,0,0,0.65)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 10,
              zIndex: 30,
            }}
          >
            {/* Gold foil embossed border */}
            <div
              style={{
                position: 'absolute',
                inset: 14,
                border: `2px solid ${COLORS.goldFoil}`,
                opacity: 0.55,
              }}
            />
            <div
              style={{
                fontFamily: FONT_STACK,
                fontSize: 64,
                fontWeight: 900,
                letterSpacing: '0.12em',
                color: COLORS.goldFoil,
                textShadow: '0 3px 10px rgba(0,0,0,0.55)',
              }}
            >
              GEMINI 4 NEON
            </div>
            <div
              style={{
                fontFamily: SANS_STACK,
                fontSize: 22,
                fontWeight: 700,
                letterSpacing: '0.28em',
                color: COLORS.goldLight,
                opacity: 0.9,
              }}
            >
              前沿推理 · 百万窗口 · 极速执行
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
