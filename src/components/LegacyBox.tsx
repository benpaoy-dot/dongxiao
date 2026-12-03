import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONT_STACK, MONO_STACK, SANS_STACK } from '../constants';

interface LegacyBoxProps {
  /** 'intro' (Scene 1) | 'compare' (Scene 9) | 'burst' (Scene 10-11) */
  mode: 'intro' | 'compare' | 'burst';
  /** Local frame relative to intro start (0..108) */
  introFrame?: number;
  /** Whether to show the black ribbon banner "• 顾此失彼 •" */
  showAverageBanner?: boolean;
  bannerFrame?: number;
  /** Burst progress 0..1 for Scene 10 top explosion */
  burstProgress?: number;
  scale?: number;
}

export const LegacyBox: React.FC<LegacyBoxProps> = ({
  mode,
  introFrame = 0,
  showAverageBanner = false,
  bannerFrame = 0,
  burstProgress = 0,
  scale = 1,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Intro Scene 1 animations
  const cardInProgress =
    mode === 'intro'
      ? interpolate(introFrame, [4, 24, 38], [0, 0.55, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : 1;

  // Card starts lower-right tilted, lifts above slot, drops into top slot
  const promptCardX = interpolate(cardInProgress, [0, 0.45, 0.72, 1], [190, 80, 0, 0]);
  const promptCardY = interpolate(cardInProgress, [0, 0.45, 0.72, 1], [230, -135, -108, 12]);
  const promptCardRot = interpolate(cardInProgress, [0, 0.45, 0.72, 1], [12, 4, 0, 0]);
  const promptCardClip = interpolate(cardInProgress, [0.72, 1], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Hand crank rotation during intro (frames 32..68)
  const crankAngle =
    mode === 'intro'
      ? interpolate(introFrame, [32, 70], [0, 720], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : mode === 'burst'
      ? Math.sin(frame * 0.9) * 35 * burstProgress
      : 15;

  // Subtle mechanical box wobble when cranking or bursting
  const crankShake =
    mode === 'intro' && introFrame >= 34 && introFrame <= 68
      ? Math.sin(introFrame * 1.9) * 2.5
      : mode === 'burst' && burstProgress > 0.02 && burstProgress < 0.85
      ? Math.sin(frame * 2.4) * 5 * (1 - burstProgress * 0.4)
      : 0;

  // Output grey card ejection (frames 60..78)
  const outCardProgress =
    mode === 'intro'
      ? spring({
          frame: Math.max(0, introFrame - 60),
          fps,
          config: { damping: 14, stiffness: 150 },
        })
      : 1;

  // Red X stamp slam (frames 80+)
  const stampProgress =
    mode === 'intro'
      ? spring({
          frame: Math.max(0, introFrame - 80),
          fps,
          config: { damping: 12, stiffness: 280 },
        })
      : 1;

  const stampScale = interpolate(stampProgress, [0, 1], [2.2, 1]);
  const showStamp = mode !== 'intro' || introFrame >= 80;

  // Banner slam in Scene 9
  const bannerSpring = showAverageBanner
    ? spring({
        frame: Math.max(0, bannerFrame),
        fps,
        config: { damping: 13, stiffness: 240 },
      })
    : 0;

  // Burst lid flap angle
  const lidOpen = interpolate(burstProgress, [0, 0.25, 1], [0, 1, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'relative',
        width: 560,
        height: 440,
        transform: `scale(${scale}) translate(${crankShake}px, ${Math.abs(crankShake) * -0.4}px)`,
        transformOrigin: 'center center',
      }}
    >
      {/* Ground shadow on wooden desk */}
      <div
        style={{
          position: 'absolute',
          left: 24,
          top: 235,
          width: 490,
          height: 145,
          background:
            'radial-gradient(ellipse at center, rgba(10,5,1,0.78) 0%, rgba(10,5,1,0.35) 55%, transparent 78%)',
          transform: 'skewX(-18deg)',
          filter: 'blur(8px)',
        }}
      />

      {/* Ejected dull grey output card resting on desk below box */}
      {(mode !== 'intro' || introFrame >= 60) && (
        <div
          style={{
            position: 'absolute',
            left: 112,
            top: 295 + interpolate(outCardProgress, [0, 1], [-55, 36]),
            width: 248,
            height: 116,
            backgroundColor: '#CFC8BC',
            border: '2px solid #A8A093',
            boxShadow: '0 14px 26px rgba(0,0,0,0.45)',
            transform: `perspective(600px) rotateX(46deg) rotateZ(-4deg) scale(${interpolate(
              outCardProgress,
              [0, 1],
              [0.75, 1]
            )})`,
            opacity: outCardProgress,
            padding: 14,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          {/* Bland grey thumbnail */}
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <div
              style={{
                width: 112,
                height: 70,
                backgroundColor: '#ABA59B',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: 26,
                  backgroundColor: '#918C83',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  top: 12,
                  right: 16,
                  width: 18,
                  height: 18,
                  borderRadius: '50%',
                  backgroundColor: '#C5C0B7',
                }}
              />
            </div>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div style={{ height: 7, width: '90%', backgroundColor: '#9D978E', borderRadius: 2 }} />
              <div style={{ height: 7, width: '68%', backgroundColor: '#ABA59C', borderRadius: 2 }} />
              <div style={{ height: 7, width: '78%', backgroundColor: '#B5AFA6', borderRadius: 2 }} />
            </div>
          </div>

          {/* Red circular X stamp */}
          {showStamp && (
            <div
              style={{
                position: 'absolute',
                right: 16,
                bottom: 12,
                width: 66,
                height: 66,
                borderRadius: '50%',
                border: `5px solid ${COLORS.stampRed}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transform: `scale(${stampScale}) rotate(-12deg)`,
                opacity: stampProgress,
                backgroundColor: 'rgba(217, 59, 48, 0.08)',
              }}
            >
              <svg width="38" height="38" viewBox="0 0 38 38">
                <path
                  d="M8 8 L30 30 M30 8 L8 30"
                  stroke={COLORS.stampRed}
                  strokeWidth="6"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          )}
        </div>
      )}

      {/* Hand crank on right side of box */}
      <div
        style={{
          position: 'absolute',
          left: 448,
          top: 168,
          width: 90,
          height: 90,
          zIndex: 5,
        }}
      >
        {/* Brass shaft */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 34,
            width: 34,
            height: 12,
            background: 'linear-gradient(180deg, #E8B84B 0%, #A9751D 100%)',
            borderRadius: 4,
            boxShadow: '0 4px 8px rgba(0,0,0,0.45)',
          }}
        />
        {/* Rotating crank arm + red grip */}
        <div
          style={{
            position: 'absolute',
            left: 28,
            top: 40,
            transformOrigin: '0 0',
            transform: `rotate(${crankAngle}deg)`,
          }}
        >
          <div
            style={{
              width: 10,
              height: 46,
              background: 'linear-gradient(90deg, #F0C65A, #B57E20)',
              borderRadius: 5,
              transform: 'translate(-5px, 0)',
              boxShadow: '0 4px 8px rgba(0,0,0,0.4)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 38,
              width: 30,
              height: 14,
              borderRadius: 7,
              background: 'linear-gradient(180deg, #EF5542, #B6291D)',
              boxShadow: '0 4px 10px rgba(0,0,0,0.45)',
            }}
          />
        </div>
      </div>

      {/* 3D Isometric Kraft Cardboard Box SVG */}
      <svg
        width="490"
        height="340"
        viewBox="0 0 490 340"
        style={{ position: 'absolute', left: 10, top: 8, zIndex: 10 }}
      >
        <defs>
          <linearGradient id="boxTopGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#DDD0B8" />
            <stop offset="100%" stopColor="#C1B299" />
          </linearGradient>
          <linearGradient id="boxFrontGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#C8B99F" />
            <stop offset="100%" stopColor="#9E8F78" />
          </linearGradient>
          <linearGradient id="boxSideGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#8E7F68" />
            <stop offset="100%" stopColor="#635645" />
          </linearGradient>
        </defs>

        {/* Top face */}
        <polygon
          points="72,38 446,38 394,102 22,102"
          fill="url(#boxTopGrad)"
          stroke="#8E7E66"
          strokeWidth="1.5"
        />

        {/* Burst-open back flaps in Scene 10 */}
        {lidOpen > 0.01 && (
          <g opacity={lidOpen}>
            <polygon
              points={`72,38 446,38 ${446 + lidOpen * 20},${38 - lidOpen * 32} ${52},${38 - lidOpen * 34}`}
              fill="#B6A78D"
              stroke="#7A6D58"
              strokeWidth="1.5"
            />
            <polygon
              points="76,42 436,42 390,98 30,98"
              fill="#2B2118"
            />
          </g>
        )}

        {/* Top prompt slot */}
        <polygon
          points="108,58 368,58 358,72 98,72"
          fill="#221912"
          stroke="#7E705B"
          strokeWidth="1"
        />
        <text
          x="228"
          y="91"
          textAnchor="middle"
          fill="#5C4E3C"
          fontFamily={MONO_STACK}
          fontSize="14"
          letterSpacing="4"
          fontWeight="700"
        >
          PROMPT IN
        </text>

        {/* Front face */}
        <polygon
          points="22,102 394,102 394,322 22,322"
          fill="url(#boxFrontGrad)"
          stroke="#8B7C65"
          strokeWidth="1.5"
        />

        {/* Right 3D depth face */}
        <polygon
          points="394,102 446,38 446,252 394,322"
          fill="url(#boxSideGrad)"
          stroke="#6A5C49"
          strokeWidth="1.5"
        />

        {/* Cardboard corner rivets / stitching accents */}
        {[
          [38, 118],
          [378, 118],
          [38, 306],
          [378, 306],
        ].map(([cx, cy], idx) => (
          <circle key={idx} cx={cx} cy={cy} r="3.5" fill="#7C6E58" opacity="0.65" />
        ))}

        {/* Stenciled box title */}
        <text
          x="208"
          y="182"
          textAnchor="middle"
          fill="#2B241C"
          fontFamily={FONT_STACK}
          fontSize="60"
          fontWeight="800"
          letterSpacing="8"
        >
          LEGACY
        </text>
        <text
          x="208"
          y="214"
          textAnchor="middle"
          fill="#5B5041"
          fontFamily={MONO_STACK}
          fontSize="17"
          fontWeight="700"
          letterSpacing="4.5"
        >
          SINGLE-MODE MODEL
        </text>

        {/* Bottom output slot */}
        <rect
          x="84"
          y="256"
          width="248"
          height="18"
          rx="3"
          fill="#221912"
          stroke="#7A6D59"
          strokeWidth="1.5"
        />
      </svg>

      {/* Scene 1 sliding prompt card */}
      {mode === 'intro' && cardInProgress < 0.99 && (
        <div
          style={{
            position: 'absolute',
            left: 108 + promptCardX,
            top: 90 + promptCardY,
            width: 280,
            height: 158,
            backgroundColor: COLORS.paperCream,
            border: '1px solid #C8B796',
            boxShadow: '0 18px 34px rgba(0,0,0,0.48)',
            transform: `rotate(${promptCardRot}deg)`,
            clipPath: `inset(0 0 ${promptCardClip}% 0)`,
            zIndex: 20,
            padding: '16px 20px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div
            style={{
              fontFamily: SANS_STACK,
              fontSize: 15,
              color: '#7B6F5C',
              borderBottom: '1px solid #D7C8AC',
              paddingBottom: 8,
              fontWeight: 600,
            }}
          >
            旧式单一提示词
          </div>
          <div
            style={{
              fontFamily: FONT_STACK,
              fontSize: 25,
              fontWeight: 700,
              color: COLORS.inkDark,
              lineHeight: 1.45,
            }}
          >
            慢而昂贵，
            <br />
            或浅层敷衍
          </div>
          <div style={{ height: 4, width: '40%', backgroundColor: '#D7C8AC' }} />
        </div>
      )}

      {/* Scene 9 black ribbon stamp "• 顾此失彼 •" */}
      {showAverageBanner && (
        <div
          style={{
            position: 'absolute',
            left: 34,
            top: 204,
            width: 368,
            height: 62,
            backgroundColor: '#1B1917',
            borderTop: '2px solid #4A443C',
            borderBottom: '2px solid #4A443C',
            boxShadow: '0 12px 24px rgba(0,0,0,0.65)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 18,
            zIndex: 30,
            transform: `scale(${interpolate(bannerSpring, [0, 1], [1.45, 1])}) rotate(-1.5deg)`,
            opacity: bannerSpring,
          }}
        >
          <span style={{ color: COLORS.goldFoil, fontSize: 18 }}>●</span>
          <span
            style={{
              fontFamily: SANS_STACK,
              fontSize: 32,
              fontWeight: 800,
              letterSpacing: '0.16em',
              color: COLORS.paperCream,
            }}
          >
            顾此失彼
          </span>
          <span style={{ color: COLORS.goldFoil, fontSize: 18 }}>●</span>
        </div>
      )}
    </div>
  );
};
