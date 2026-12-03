import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  ACCORDION_PANELS,
  AccordionPanelSpec,
  COLORS,
  FONT_STACK,
  MONO_STACK,
  PILLARS,
  SANS_STACK,
} from '../constants';

interface PopupStageProps {
  /** 0 = closed flat book, 1 = fully opened 90deg pop-up stage */
  openProgress: number;
  /** 0..1 diorama backdrop & lighthouse reveal */
  dioramaProgress: number;
  /** 0..1 engineer character reveal */
  engineerProgress: number;
  /** 0..1 accordion 4-panel unfold */
  accordionProgress: number;
  /** 0..1 4 miniature 3D props reveal */
  propsProgress: number;
  /** 0..1 4 style header banners & stylized artwork reveal */
  stylesProgress: number;
  /** 0..1 purple orchestrator gramophone & audio waves reveal */
  orchestratorProgress: number;
  /** 0..1 playhead sweep across 4 panels */
  playheadProgress: number;
  /** Show extra luminous Neon aura on finale */
  finaleMode?: boolean;
}

const PanelArtwork: React.FC<{
  spec: AccordionPanelSpec;
  sketchOpacity: number;
  styleBlend: number;
  frame: number;
}> = ({ spec, sketchOpacity, styleBlend, frame }) => {
  // Base sketch + stylized full-color transformation
  return (
    <svg
      width="178"
      height="130"
      viewBox="0 0 178 130"
      style={{ display: 'block', borderRadius: 2, overflow: 'hidden' }}
    >
      {/* Cream cardstock base */}
      <rect width="178" height="130" fill="#F2E7D0" />

      {/* Subtle wireframe sketch (Scene 6) */}
      <g opacity={sketchOpacity * (1 - styleBlend * 0.75)} stroke="#8A7E6B" fill="none">
        {spec.styleType === 'silhouette' && (
          <>
            <path d="M12 104 Q48 80 90 96 T168 88" strokeWidth="1.5" strokeDasharray="3 3" />
            <rect x="28" y="54" width="38" height="44" strokeWidth="1.5" />
            <rect x="78" y="42" width="46" height="56" strokeWidth="1.5" />
            <circle cx="144" cy="40" r="14" strokeWidth="1.5" />
          </>
        )}
        {spec.styleType === 'halftone' && (
          <>
            <rect x="24" y="34" width="66" height="76" strokeWidth="1.5" />
            <rect x="72" y="24" width="72" height="82" strokeWidth="1.5" />
            <line x1="84" y1="44" x2="132" y2="44" strokeWidth="1.5" />
            <line x1="84" y1="58" x2="124" y2="58" strokeWidth="1.5" />
            <path d="M84 88 L100 74 L116 80 L134 64" strokeWidth="1.8" />
          </>
        )}
        {spec.styleType === 'pixel' && (
          <>
            <rect x="20" y="36" width="138" height="72" strokeWidth="1.5" />
            <polygon points="80,58 80,86 106,72" strokeWidth="1.5" />
            <path d="M30 96 H148" strokeWidth="1.5" strokeDasharray="4 4" />
          </>
        )}
        {spec.styleType === 'neon' && (
          <>
            <line x1="0" y1="92" x2="178" y2="92" strokeWidth="1.4" />
            <line x1="89" y1="48" x2="20" y2="128" strokeWidth="1.2" />
            <line x1="89" y1="48" x2="158" y2="128" strokeWidth="1.2" />
            <circle cx="89" cy="48" r="18" strokeWidth="1.5" />
          </>
        )}
      </g>

      {/* Stylized vibrant artwork (Scene 7+) */}
      {styleBlend > 0.01 && (
        <g opacity={styleBlend}>
          {spec.styleType === 'silhouette' && (
            <>
              <defs>
                <linearGradient id="silBg" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#F5A642" />
                  <stop offset="62%" stopColor="#E66932" />
                  <stop offset="100%" stopColor="#9B321F" />
                </linearGradient>
              </defs>
              <rect width="178" height="130" fill="url(#silBg)" />
              <circle cx="130" cy="44" r="24" fill="#FFE79B" opacity="0.92" />
              {/* Code brackets silhouette */}
              <path d="M0 98 L36 74 L74 88 L118 68 L178 92 L178 130 L0 130 Z" fill="#1F1714" />
              <text
                x="44"
                y="70"
                fill="#211612"
                fontFamily={MONO_STACK}
                fontSize="26"
                fontWeight="900"
              >
                {'</>'}
              </text>
              <rect x="18" y="104" width="54" height="6" rx="2" fill="#F6B856" opacity="0.85" />
              <rect x="82" y="104" width="38" height="6" rx="2" fill="#F6B856" opacity="0.55" />
            </>
          )}

          {spec.styleType === 'halftone' && (
            <>
              <defs>
                <pattern
                  id="halftoneDots"
                  width="8"
                  height="8"
                  patternUnits="userSpaceOnUse"
                >
                  <circle cx="4" cy="4" r="1.8" fill="#1F5696" opacity="0.35" />
                </pattern>
              </defs>
              <rect width="178" height="130" fill="#68B2EC" />
              <rect width="178" height="130" fill="url(#halftoneDots)" />
              <path d="M0 100 Q54 78 110 96 T178 86 L178 130 L0 130 Z" fill="#F6E9C8" />
              {/* Crisp doc cards + chart */}
              <rect x="26" y="30" width="58" height="72" rx="4" fill="#FFFDF6" stroke="#183A63" strokeWidth="2.5" />
              <rect x="76" y="20" width="74" height="82" rx="4" fill="#FFFDF6" stroke="#183A63" strokeWidth="2.5" />
              <rect x="88" y="34" width="46" height="6" rx="2" fill="#2B6CB0" />
              <rect x="88" y="46" width="36" height="5" rx="2" fill="#89B9E6" />
              <path
                d="M88 86 L104 70 L118 76 L138 56"
                stroke="#E05A3A"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            </>
          )}

          {spec.styleType === 'pixel' && (
            <>
              <rect width="178" height="130" fill="#2F80ED" />
              {/* Pixel clouds */}
              <rect x="20" y="20" width="34" height="12" fill="#FFFFFF" />
              <rect x="28" y="12" width="18" height="10" fill="#FFFFFF" />
              <rect x="116" y="26" width="38" height="12" fill="#FFFFFF" />
              <rect x="124" y="18" width="22" height="10" fill="#FFFFFF" />
              {/* Pixel green ground */}
              <rect x="0" y="102" width="178" height="28" fill="#2D8A68" />
              <rect x="0" y="96" width="178" height="8" fill="#52C48A" />
              {/* Pixel audio/video waveform bars */}
              {[0, 1, 2, 3, 4, 5, 6, 7].map((bar) => {
                const h = 16 + ((bar * 19 + Math.floor(frame * 0.4)) % 34);
                return (
                  <rect
                    key={bar}
                    x={26 + bar * 16}
                    y={92 - h}
                    width="11"
                    height={h}
                    fill={bar % 2 === 0 ? '#FFE169' : '#FF7E5F'}
                  />
                );
              })}
              {/* Pixel play triangle */}
              <polygon points="82,42 82,68 104,55" fill="#FFFFFF" />
            </>
          )}

          {spec.styleType === 'neon' && (
            <>
              <defs>
                <linearGradient id="neonBg" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#140A2E" />
                  <stop offset="58%" stopColor="#2F1363" />
                  <stop offset="100%" stopColor="#150C38" />
                </linearGradient>
              </defs>
              <rect width="178" height="130" fill="url(#neonBg)" />
              {/* Glowing neon sun/ring */}
              <circle
                cx="89"
                cy="48"
                r="22"
                fill="none"
                stroke="#3CE8F5"
                strokeWidth="3.5"
              />
              <circle cx="89" cy="48" r="14" fill="#A855F7" opacity="0.55" />
              {/* Perspective synth grid */}
              <line x1="0" y1="84" x2="178" y2="84" stroke="#F472B6" strokeWidth="2" />
              <line x1="0" y1="98" x2="178" y2="98" stroke="#3CE8F5" strokeWidth="1.2" opacity="0.7" />
              <line x1="0" y1="115" x2="178" y2="115" stroke="#3CE8F5" strokeWidth="1.2" opacity="0.7" />
              {[-60, -30, 0, 30, 60].map((dx, k) => (
                <line
                  key={k}
                  x1={89 + dx * 0.35}
                  y1={84}
                  x2={89 + dx * 1.6}
                  y2={130}
                  stroke="#3CE8F5"
                  strokeWidth="1.2"
                  opacity="0.65"
                />
              ))}
              {/* Neon sparkle nodes */}
              <circle cx="42" cy="34" r="3" fill="#3CE8F5" />
              <circle cx="138" cy="30" r="3.5" fill="#FDE047" />
              <circle cx="148" cy="58" r="2.5" fill="#F472B6" />
              <path d="M42 34 L89 48 L138 30" stroke="#3CE8F5" strokeWidth="1.2" opacity="0.7" />
            </>
          )}
        </g>
      )}
    </svg>
  );
};

const MiniProp: React.FC<{
  type: AccordionPanelSpec['propType'];
  label: string;
  progress: number;
}> = ({ type, label, progress }) => {
  if (progress <= 0.01) return null;
  const flipX = interpolate(progress, [0, 1], [85, 0]);
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        transformOrigin: 'bottom center',
        transform: `perspective(600px) rotateX(${flipX}deg) scale(${interpolate(
          progress,
          [0, 1],
          [0.7, 1]
        )})`,
        opacity: interpolate(progress, [0, 0.25], [0, 1], { extrapolateRight: 'clamp' }),
        filter: 'drop-shadow(0 12px 12px rgba(0,0,0,0.45))',
      }}
    >
      {type === 'rocket' && (
        <svg width="86" height="102" viewBox="0 0 86 102">
          {/* Paper-cutout retro rocket */}
          <path d="M43 8 C58 26 60 54 56 76 H30 C26 54 28 26 43 8 Z" fill="#F6EBDA" stroke="#221C17" strokeWidth="2.5" />
          <path d="M35 20 C39 13 43 8 43 8 C43 8 47 13 51 20 Z" fill="#E05A3A" />
          <circle cx="43" cy="42" r="9.5" fill="#3CE8F5" stroke="#183456" strokeWidth="2.5" />
          <path d="M29 58 L14 78 L30 74 Z" fill="#E05A3A" stroke="#221C17" strokeWidth="2" />
          <path d="M57 58 L72 78 L56 74 Z" fill="#E05A3A" stroke="#221C17" strokeWidth="2" />
          <path d="M36 78 L43 96 L50 78 Z" fill="#F5A623" />
        </svg>
      )}
      {type === 'vault' && (
        <svg width="96" height="92" viewBox="0 0 96 92">
          {/* Paper-cutout 1M Context Vault / Stacked Layers */}
          <rect x="12" y="54" width="72" height="26" rx="4" fill="#E5A22E" stroke="#221C17" strokeWidth="2.5" />
          <rect x="16" y="32" width="64" height="24" rx="4" fill="#F4E9D4" stroke="#221C17" strokeWidth="2.5" />
          <rect x="22" y="12" width="52" height="22" rx="4" fill="#2D8A68" stroke="#221C17" strokeWidth="2.5" />
          <text x="48" y="28" textAnchor="middle" fill="#FFF7E8" fontFamily={MONO_STACK} fontSize="13" fontWeight="800">
            1M
          </text>
          <rect x="26" y="42" width="44" height="5" rx="2" fill="#8E7E66" />
          <circle cx="48" cy="67" r="6" fill="#221C17" />
        </svg>
      )}
      {type === 'terminal' && (
        <svg width="96" height="92" viewBox="0 0 96 92">
          {/* Paper-cutout Retro Workstation PC */}
          <rect x="14" y="10" width="68" height="50" rx="5" fill="#E9DEC8" stroke="#221C17" strokeWidth="2.5" />
          <rect x="22" y="18" width="52" height="34" rx="3" fill="#17324F" />
          <rect x="28" y="25" width="24" height="4" rx="1" fill="#3CE8F5" />
          <rect x="28" y="33" width="36" height="4" rx="1" fill="#6EE7B7" />
          <rect x="28" y="41" width="18" height="4" rx="1" fill="#FBBF24" />
          <polygon points="8,66 88,66 82,82 14,82" fill="#D5C6AA" stroke="#221C17" strokeWidth="2.5" />
          <rect x="22" y="72" width="52" height="4" rx="1" fill="#6B5E4C" />
        </svg>
      )}
      {type === 'orbit' && (
        <svg width="92" height="96" viewBox="0 0 92 96">
          {/* Paper-cutout Multi-Agent Orbit Tower */}
          <line x1="46" y1="36" x2="46" y2="82" stroke="#221C17" strokeWidth="4" />
          <polygon points="28,82 64,82 56,66 36,66" fill="#7B3FA0" stroke="#221C17" strokeWidth="2.2" />
          <ellipse cx="46" cy="36" rx="32" ry="12" fill="none" stroke="#3CE8F5" strokeWidth="2.8" />
          <circle cx="46" cy="36" r="12" fill="#F4E9D4" stroke="#183456" strokeWidth="2.5" />
          <text x="46" y="41" textAnchor="middle" fill="#183456" fontSize="14" fontWeight="900">
            ✦
          </text>
          <circle cx="16" cy="34" r="6" fill="#E05A3A" stroke="#221C17" strokeWidth="1.8" />
          <circle cx="76" cy="38" r="6" fill="#2D8A68" stroke="#221C17" strokeWidth="1.8" />
          <circle cx="46" cy="14" r="6" fill="#E5A22E" stroke="#221C17" strokeWidth="1.8" />
        </svg>
      )}
      <div
        style={{
          marginTop: -4,
          padding: '2px 10px',
          backgroundColor: COLORS.navyCover,
          color: COLORS.goldLight,
          fontFamily: SANS_STACK,
          fontSize: 13,
          fontWeight: 700,
          borderRadius: 3,
          border: `1px solid ${COLORS.goldFoil}`,
          whiteSpace: 'nowrap',
        }}
      >
        {label}
      </div>
    </div>
  );
};

export const PopupStage: React.FC<PopupStageProps> = ({
  openProgress,
  dioramaProgress,
  engineerProgress,
  accordionProgress,
  propsProgress,
  stylesProgress,
  orchestratorProgress,
  playheadProgress,
  finaleMode = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Smooth rotating lighthouse searchlight beam
  const beamAngle = Math.sin(frame * 0.045) * 9 - 8;
  const beamOpacity = dioramaProgress * (finaleMode ? 0.65 : 0.45);

  // Engineer shifts neatly to the right as accordion unfolds
  const engineerX = interpolate(accordionProgress, [0, 1], [775, 985]);
  const engineerY = interpolate(accordionProgress, [0, 1], [358, 412]);

  // Closed cover visibility when openProgress < 0.35
  const closedOpacity = interpolate(openProgress, [0, 0.25], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const stageOpacity = interpolate(openProgress, [0.15, 0.4], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Cover hinge rotation: closed (-90deg flat on floor) -> open (0deg upright)
  const backdropTilt = interpolate(openProgress, [0, 1], [-86, 0]);

  return (
    <div
      style={{
        position: 'relative',
        width: 1120,
        height: 670,
      }}
    >
      {/* Ground table shadow under book */}
      <div
        style={{
          position: 'absolute',
          left: -24,
          right: -24,
          top: 425,
          height: 245,
          background:
            'radial-gradient(ellipse at center, rgba(6,3,0,0.82) 0%, rgba(6,3,0,0.4) 56%, transparent 80%)',
          filter: 'blur(16px)',
        }}
      />

      {/* CLOSED FLAT BOOK (visible when openProgress is near 0, e.g. Scene 10) */}
      {closedOpacity > 0.01 && (
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: 410,
            width: 1020,
            height: 220,
            transform: 'translateX(-50%) perspective(1100px) rotateX(46deg)',
            opacity: closedOpacity,
            backgroundColor: COLORS.navyCover,
            backgroundImage:
              'linear-gradient(180deg, #1B395E 0%, #132844 65%, #0E1F36 100%)',
            border: '3px solid #284E7D',
            boxShadow: '0 24px 36px rgba(0,0,0,0.65)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            zIndex: 15,
          }}
        >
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
            }}
          >
            GEMINI 4 NEON
          </div>
          <div
            style={{
              fontFamily: SANS_STACK,
              fontSize: 21,
              fontWeight: 700,
              letterSpacing: '0.26em',
              color: COLORS.goldLight,
            }}
          >
            前沿推理 · 百万窗口 · 极速执行
          </div>
          {/* 5 colored tabs protruding */}
          {PILLARS.map((p, i) => (
            <div
              key={p.id}
              style={{
                position: 'absolute',
                left: 72 + i * 194,
                bottom: -20,
                width: 74,
                height: 20,
                backgroundColor: p.color,
                borderRadius: '0 0 6px 6px',
              }}
            />
          ))}
        </div>
      )}

      {/* OPEN 3D POP-UP STAGE */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: stageOpacity,
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Floor Base of Open Book (Cream paper trapezoid in perspective) */}
        <svg
          width="1160"
          height="240"
          viewBox="0 0 1160 240"
          style={{
            position: 'absolute',
            left: -20,
            top: 444,
            zIndex: 10,
          }}
        >
          {/* Outer deep navy book frame */}
          <polygon
            points="30,0 1130,0 1156,210 4,210"
            fill={COLORS.navyCover}
            stroke="#244672"
            strokeWidth="2"
          />
          {/* Inner cream paper floor */}
          <polygon
            points="44,8 1116,8 1138,194 22,194"
            fill={COLORS.paperCream}
          />
          {/* Soft floor shadow cast by upright wall */}
          <linearGradient id="floorShade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(22,14,6,0.28)" />
            <stop offset="35%" stopColor="rgba(22,14,6,0.06)" />
            <stop offset="100%" stopColor="rgba(22,14,6,0.0)" />
          </linearGradient>
          <polygon
            points="44,8 1116,8 1138,194 22,194"
            fill="url(#floorShade)"
          />
          {/* Book thickness front edge */}
          <polygon
            points="4,210 1156,210 1152,226 8,226"
            fill="#0D1D33"
          />
        </svg>

        {/* Upright Back Wall of Pop-Up Book */}
        <div
          style={{
            position: 'absolute',
            left: 10,
            top: 8,
            width: 1100,
            height: 442,
            backgroundColor: COLORS.navyCover,
            padding: 14,
            boxSizing: 'border-box',
            transformOrigin: 'bottom center',
            transform: `perspective(1350px) rotateX(${backdropTilt}deg)`,
            boxShadow: finaleMode
              ? '0 -12px 60px rgba(60, 232, 245, 0.25), 0 22px 44px rgba(0,0,0,0.65)'
              : '0 22px 44px rgba(0,0,0,0.65)',
            border: '2px solid #264A76',
            zIndex: 12,
          }}
        >
          {/* Inner cream canvas (visible right after opening, before diorama slides in) */}
          <div
            style={{
              position: 'relative',
              width: '100%',
              height: '100%',
              backgroundColor: COLORS.paperCream,
              overflow: 'hidden',
            }}
          >
            {/* DIORAMA LAYER (Scene 4+): Starry Teal Sky, Moon, Layered Mountains, Tech-Coastal Village & Neon Lighthouse */}
            {dioramaProgress > 0.01 && (
              <svg
                width="1072"
                height="414"
                viewBox="0 0 1072 414"
                style={{
                  position: 'absolute',
                  inset: 0,
                  opacity: dioramaProgress,
                  transform: `translateY(${interpolate(dioramaProgress, [0, 1], [36, 0])}px)`,
                }}
              >
                <defs>
                  <linearGradient id="nightSky" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#092935" />
                    <stop offset="52%" stopColor="#124A58" />
                    <stop offset="86%" stopColor="#2A7478" />
                    <stop offset="100%" stopColor="#3F8F8B" />
                  </linearGradient>
                  <radialGradient id="moonGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#FFF5D6" stopOpacity="0.9" />
                    <stop offset="45%" stopColor="#F5DC9B" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#F5DC9B" stopOpacity="0" />
                  </radialGradient>
                  <linearGradient id="seaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#174059" />
                    <stop offset="100%" stopColor="#0C2436" />
                  </linearGradient>
                  <linearGradient id="beamGrad" x1="1" y1="0.5" x2="0" y2="0.5">
                    <stop offset="0%" stopColor="#FFF0B3" stopOpacity="0.88" />
                    <stop offset="45%" stopColor="#3CE8F5" stopOpacity="0.34" />
                    <stop offset="100%" stopColor="#3CE8F5" stopOpacity="0" />
                  </linearGradient>
                </defs>

                {/* Sky */}
                <rect width="1072" height="310" fill="url(#nightSky)" />

                {/* Subtle twinkling stars */}
                {[
                  [90, 48], [160, 82], [230, 34], [380, 52], [470, 84],
                  [560, 40], [645, 72], [730, 44], [810, 68], [975, 42],
                  [1020, 96], [130, 148], [430, 132], [690, 126],
                ].map(([sx, sy], idx) => (
                  <circle
                    key={idx}
                    cx={sx}
                    cy={sy}
                    r={idx % 3 === 0 ? 2.4 : 1.5}
                    fill={idx % 4 === 0 ? '#3CE8F5' : '#FFF4D2'}
                    opacity={0.45 + 0.5 * Math.abs(Math.sin(frame * 0.05 + idx * 1.3))}
                  />
                ))}

                {/* Glowing Cream-Gold Full Moon */}
                <circle cx="310" cy="136" r="118" fill="url(#moonGlow)" />
                <circle cx="310" cy="136" r="66" fill="#F6E6BC" />
                <circle cx="292" cy="122" r="10" fill="#EAD6A4" opacity="0.55" />
                <circle cx="332" cy="154" r="14" fill="#EAD6A4" opacity="0.45" />

                {/* Distant paper-craft mountain ridges */}
                <path
                  d="M0 282 L130 226 L260 258 L415 212 L565 248 L715 198 L855 245 L1072 214 L1072 305 L0 305 Z"
                  fill="#19525E"
                  opacity="0.85"
                />
                <path
                  d="M0 296 L185 248 L355 278 L535 234 L710 274 L860 238 L1072 268 L1072 314 L0 314 Z"
                  fill="#246269"
                />

                {/* Sea water plane */}
                <rect x="0" y="294" width="1072" height="120" fill="url(#seaGrad)" />

                {/* Shimmering moon reflections on water */}
                {[0, 1, 2, 3, 4, 5].map((r) => (
                  <rect
                    key={r}
                    x={268 + r * 6 + Math.sin(frame * 0.08 + r) * 5}
                    y={308 + r * 15}
                    width={84 - r * 11}
                    height="4.5"
                    rx="2"
                    fill="#F6E6BC"
                    opacity={0.55 - r * 0.07}
                  />
                ))}

                {/* Colorful Paper-Craft Coastal Houses (exact reference charm) */}
                {[
                  { x: 105, w: 46, h: 52, body: '#E05A3A', roof: '#1F3A56' },
                  { x: 155, w: 50, h: 66, body: '#F4E5C3', roof: '#C94432' },
                  { x: 209, w: 44, h: 48, body: '#E5A22E', roof: '#1F3A56' },
                  { x: 257, w: 52, h: 60, body: '#3B9B8E', roof: '#E05A3A' },
                  { x: 313, w: 46, h: 46, body: '#F4E5C3', roof: '#2B6CB0' },
                ].map((h, idx) => (
                  <g key={idx}>
                    {/* House shadow & wall */}
                    <rect x={h.x} y={294 - h.h} width={h.w} height={h.h} fill={h.body} />
                    <polygon
                      points={`${h.x - 4},${294 - h.h} ${h.x + h.w / 2},${294 - h.h - 22} ${h.x + h.w + 4},${294 - h.h}`}
                      fill={h.roof}
                    />
                    {/* Warm glowing windows */}
                    <rect x={h.x + 11} y={294 - h.h + 14} width="9" height="11" fill="#FFE89E" />
                    <rect x={h.x + h.w - 20} y={294 - h.h + 14} width="9" height="11" fill="#FFE89E" />
                    {/* Water reflection */}
                    <rect
                      x={h.x + 4}
                      y={300}
                      width={h.w - 8}
                      height={18}
                      fill={h.body}
                      opacity="0.26"
                    />
                  </g>
                ))}

                {/* Right Rocky Cliff + Iconic Red-and-White Neon Lighthouse */}
                <path
                  d="M780 315 L845 256 L925 244 L1072 252 L1072 414 L750 414 Z"
                  fill="#1C332E"
                />
                <path
                  d="M845 256 L925 244 L1072 252 L1072 276 L920 268 L838 282 Z"
                  fill="#2C5248"
                />

                {/* Volumetric sweeping searchlight beam */}
                <g
                  transform={`translate(918, 92) rotate(${beamAngle})`}
                  opacity={beamOpacity}
                >
                  <polygon points="0,-10 -560,-108 -560,72 0,10" fill="url(#beamGrad)" />
                </g>

                {/* Lighthouse tower */}
                <g transform="translate(874, 54)">
                  {/* Tower body */}
                  <polygon points="24,48 64,48 74,196 14,196" fill="#F6EBD4" stroke="#1E1A16" strokeWidth="2" />
                  {/* Red stripes */}
                  <polygon points="21,82 67,82 69,112 19,112" fill="#D94534" />
                  <polygon points="17,140 71,140 73,168 15,168" fill="#D94534" />
                  {/* Lantern gallery */}
                  <rect x="18" y="42" width="52" height="8" rx="2" fill="#183456" />
                  <rect x="26" y="18" width="36" height="24" fill="#FFF3B8" stroke="#183456" strokeWidth="2.5" />
                  <circle cx="44" cy="30" r="9" fill="#3CE8F5" opacity="0.7" />
                  <circle cx="44" cy="30" r="5" fill="#FFFFFF" />
                  {/* Dome roof */}
                  <path d="M22 18 Q44 -4 66 18 Z" fill="#D94534" stroke="#183456" strokeWidth="2" />
                </g>

                {/* Subtle foreground paper wave strip along bottom edge */}
                <path
                  d="M0 398 Q40 388 80 398 T160 398 T240 398 T320 398 T400 398 T480 398 T560 398 T640 398 T720 398 T800 398 T880 398 T960 398 T1072 398 L1072 414 L0 414 Z"
                  fill="#E8D8B8"
                  opacity="0.92"
                />

                {/* Subtle Gemini 4 Neon badge watermark in top-left of diorama sky */}
                <g opacity={finaleMode ? 0.95 : 0.72}>
                  <text
                    x="26"
                    y="40"
                    fill="#F7D782"
                    fontFamily={MONO_STACK}
                    fontSize="16"
                    fontWeight="700"
                    letterSpacing="3"
                  >
                    ✦ GEMINI 4 NEON
                  </text>
                </g>
              </svg>
            )}
          </div>
        </div>

        {/* 4-PANEL ACCORDION STRIP (Scene 5+) */}
        {accordionProgress > 0.01 && (
          <div
            style={{
              position: 'absolute',
              left: 170,
              top: 325,
              width: 760,
              height: 225,
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'center',
              zIndex: 25,
            }}
          >
            {ACCORDION_PANELS.map((panel, i) => {
              const panelLocal = interpolate(
                accordionProgress,
                [i * 0.16, Math.min(1, i * 0.16 + 0.48)],
                [0, 1],
                { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
              );
              if (panelLocal <= 0.01) return null;

              const foldSign = i % 2 === 0 ? 1 : -1;
              const styleHeaderP = interpolate(
                stylesProgress,
                [i * 0.16, Math.min(1, i * 0.16 + 0.45)],
                [0, 1],
                { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
              );

              return (
                <div
                  key={panel.index}
                  style={{
                    width: 190,
                    height: 184,
                    transformOrigin: 'left center',
                    transform: `perspective(900px) rotateY(${
                      foldSign * 11 * panelLocal + (1 - panelLocal) * 86
                    }deg) scaleX(${interpolate(panelLocal, [0, 1], [0.25, 1])})`,
                    opacity: interpolate(panelLocal, [0, 0.2], [0, 1], {
                      extrapolateRight: 'clamp',
                    }),
                    marginLeft: i === 0 ? 0 : -4,
                    position: 'relative',
                    filter: 'drop-shadow(0 14px 16px rgba(0,0,0,0.45))',
                  }}
                >
                  {/* Navy & Gold Style Header Banner (Scene 7+) */}
                  {styleHeaderP > 0.01 && (
                    <div
                      style={{
                        position: 'absolute',
                        left: 6,
                        right: 6,
                        top: -36,
                        height: 36,
                        backgroundColor: COLORS.navyCover,
                        border: `1.5px solid ${COLORS.goldFoil}`,
                        borderBottom: 'none',
                        borderRadius: '5px 5px 0 0',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transformOrigin: 'bottom center',
                        transform: `perspective(500px) rotateX(${interpolate(
                          styleHeaderP,
                          [0, 1],
                          [-88, 0]
                        )}deg)`,
                        opacity: styleHeaderP,
                      }}
                    >
                      <span
                        style={{
                          fontFamily: SANS_STACK,
                          fontSize: 18,
                          fontWeight: 800,
                          color: COLORS.goldLight,
                          letterSpacing: '0.1em',
                        }}
                      >
                        {panel.styleTitle}
                      </span>
                    </div>
                  )}

                  {/* Cream Accordion Cardstock Body */}
                  <div
                    style={{
                      width: '100%',
                      height: '100%',
                      backgroundColor: i % 2 === 0 ? '#F4E9D4' : '#E7D8BC',
                      border: '2px solid #C8B594',
                      boxSizing: 'border-box',
                      padding: '8px 6px 6px',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                    }}
                  >
                    {/* Header row: 档位 N + Thinking Level */}
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'baseline',
                        padding: '0 4px 4px',
                        borderBottom: '1px solid #D2C1A1',
                      }}
                    >
                      <span
                        style={{
                          fontFamily: SANS_STACK,
                          fontSize: 14,
                          fontWeight: 700,
                          color: '#5C5040',
                        }}
                      >
                        {panel.tag}
                      </span>
                      <span
                        style={{
                          fontFamily: MONO_STACK,
                          fontSize: 16,
                          fontWeight: 800,
                          color: COLORS.stampRed,
                        }}
                      >
                        {panel.level}
                      </span>
                    </div>

                    {/* Panel Graphic Window */}
                    <div style={{ marginTop: 4 }}>
                      <PanelArtwork
                        spec={panel}
                        sketchOpacity={propsProgress}
                        styleBlend={styleHeaderP}
                        frame={frame}
                      />
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Sweeping Coral Playhead Pointer (Scene 8) */}
            {playheadProgress > 0.01 && playheadProgress < 0.99 && (
              <div
                style={{
                  position: 'absolute',
                  left: interpolate(playheadProgress, [0, 1], [16, 728]),
                  top: -54,
                  zIndex: 40,
                  opacity: interpolate(playheadProgress, [0, 0.08, 0.92, 1], [0, 1, 1, 0]),
                  filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.45))',
                }}
              >
                <svg width="24" height="22" viewBox="0 0 24 22">
                  <polygon points="0,0 24,0 12,20" fill="#E05A3A" stroke="#FFF7E8" strokeWidth="2" />
                </svg>
              </div>
            )}
          </div>
        )}

        {/* 4 MINIATURE 3D PAPER PROPS IN FRONT OF ACCORDION (Scene 6+) */}
        {propsProgress > 0.01 && (
          <div
            style={{
              position: 'absolute',
              left: 170,
              top: 478,
              width: 760,
              display: 'flex',
              justifyContent: 'space-around',
              alignItems: 'flex-end',
              zIndex: 32,
            }}
          >
            {ACCORDION_PANELS.map((panel, i) => {
              const p = interpolate(
                propsProgress,
                [i * 0.17, Math.min(1, i * 0.17 + 0.45)],
                [0, 1],
                { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
              );
              return (
                <div key={panel.index} style={{ width: 170, display: 'flex', justifyContent: 'center' }}>
                  <MiniProp type={panel.propType} label={panel.propLabel} progress={p} />
                </div>
              );
            })}
          </div>
        )}

        {/* PURPLE ORCHESTRATOR GRAMOPHONE / SIGNAL CONSOLE ON LEFT (Scene 8+) */}
        {orchestratorProgress > 0.01 && (
          <div
            style={{
              position: 'absolute',
              left: 34,
              top: 438,
              transformOrigin: 'bottom center',
              transform: `perspective(600px) rotateX(${interpolate(
                orchestratorProgress,
                [0, 1],
                [85, 0]
              )}deg) scale(${interpolate(orchestratorProgress, [0, 1], [0.7, 1])})`,
              opacity: orchestratorProgress,
              zIndex: 35,
              filter: 'drop-shadow(0 14px 14px rgba(0,0,0,0.52))',
            }}
          >
            <svg width="160" height="142" viewBox="0 0 160 142">
              {/* Gramophone horn */}
              <path
                d="M54 78 C54 44 82 28 112 18 L124 62 C92 66 76 74 68 86 Z"
                fill="#7B3FA0"
                stroke="#1E1A16"
                strokeWidth="2.5"
              />
              <ellipse cx="118" cy="40" rx="11" ry="23" fill="#4E216B" stroke="#E5B44B" strokeWidth="2" />
              {/* Wooden turntable box */}
              <rect x="20" y="84" width="76" height="44" rx="4" fill="#5E3524" stroke="#1E1A16" strokeWidth="2.5" />
              <ellipse cx="58" cy="84" rx="34" ry="9" fill="#1D1A18" stroke="#E5B44B" strokeWidth="1.5" />
              <circle cx="58" cy="84" r="5" fill="#E5B44B" />
              {/* Animated sound/agent signal waveform */}
              {[0, 1, 2, 3, 4, 5].map((w) => {
                const waveY = 26 + Math.sin(frame * 0.25 + w * 0.9) * 9;
                return (
                  <rect
                    key={w}
                    x={128 + w * 6}
                    y={waveY}
                    width="3.5"
                    height={14 + (w % 3) * 8}
                    rx="2"
                    fill={w % 2 === 0 ? '#3CE8F5' : '#E5B44B'}
                    opacity="0.92"
                  />
                );
              })}
            </svg>
          </div>
        )}

        {/* PAPER-CUTOUT ARCHITECT CHARACTER ON RIGHT (Scene 4+) */}
        {engineerProgress > 0.01 && (
          <div
            style={{
              position: 'absolute',
              left: engineerX,
              top: engineerY,
              transformOrigin: 'bottom center',
              transform: `perspective(600px) rotateX(${interpolate(
                engineerProgress,
                [0, 1],
                [85, 0]
              )}deg)`,
              opacity: engineerProgress,
              zIndex: 36,
              filter: 'drop-shadow(0 12px 12px rgba(0,0,0,0.48))',
            }}
          >
            <svg width="94" height="162" viewBox="0 0 94 162">
              {/* Cream paper cutout outline silhouette */}
              <rect x="12" y="10" width="70" height="144" rx="22" fill="#F4E9D4" opacity="0.22" />
              {/* Legs */}
              <rect x="33" y="114" width="9" height="36" rx="4" fill="#1D2633" />
              <rect x="52" y="114" width="9" height="36" rx="4" fill="#1D2633" />
              {/* Warm yellow coat */}
              <path d="M22 58 Q47 48 72 58 L76 118 H18 Z" fill="#E9AE2B" stroke="#1E1A16" strokeWidth="2.5" />
              {/* Head & hair */}
              <circle cx="47" cy="36" r="18" fill="#F7DFC4" stroke="#1E1A16" strokeWidth="2.4" />
              <path d="M29 34 C31 15 63 15 65 34 C58 24 36 24 29 34 Z" fill="#1E1A16" />
              <circle cx="41" cy="37" r="2.2" fill="#1E1A16" />
              <circle cx="53" cy="37" r="2.2" fill="#1E1A16" />
              {/* Holding glowing Gemini 4 Neon blueprint card */}
              <rect x="26" y="72" width="42" height="32" rx="4" fill="#152C49" stroke="#3CE8F5" strokeWidth="2" />
              <text x="47" y="94" textAnchor="middle" fill="#3CE8F5" fontSize="18" fontWeight="900">
                ✦
              </text>
            </svg>
          </div>
        )}
      </div>
    </div>
  );
};
