import React from 'react';
import {
  AbsoluteFill,
  Audio,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { COLORS, TIMELINE } from './constants';
import { FloodCards } from './components/FloodCards';
import { LegacyBox } from './components/LegacyBox';
import { PaperSubtitle } from './components/PaperSubtitle';
import { PillarCards } from './components/PillarCards';
import { PopupStage } from './components/PopupStage';
import { SpeechDialogue } from './components/SpeechDialogue';
import { WoodDeskBackdrop } from './components/WoodDeskBackdrop';

export const Gemini4NeonVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // --- SCENE PHASE FLAGS ---
  const isScene1 = frame < TIMELINE.s1End;
  const isScene2 = frame >= TIMELINE.s2Start && frame < TIMELINE.s2End;
  const isMainStage = frame >= TIMELINE.s3Start;

  // --- POP-UP BOOK OPEN / CLOSE / FINALE BURST ---
  const initialOpen = spring({
    frame: Math.max(0, frame - TIMELINE.s3Start),
    fps,
    config: { damping: 15, stiffness: 110 },
  });

  const scene10Close =
    frame >= TIMELINE.s10Start
      ? spring({
          frame: frame - TIMELINE.s10Start,
          fps,
          config: { damping: 16, stiffness: 150 },
        })
      : 0;

  const finaleBurst =
    frame >= TIMELINE.s11Start + 46
      ? spring({
          frame: frame - (TIMELINE.s11Start + 46),
          fps,
          config: { damping: 11, stiffness: 155, mass: 0.85 },
        })
      : 0;

  const openProgress = Math.max(
    0,
    Math.min(1, initialOpen - scene10Close + finaleBurst)
  );

  // --- PROGRESSIVE STAGE LAYERS (SCENES 4..8) ---
  const dioramaRaw = spring({
    frame: Math.max(0, frame - TIMELINE.s4Start),
    fps,
    config: { damping: 16, stiffness: 120 },
  });
  const engineerRaw = spring({
    frame: Math.max(0, frame - (TIMELINE.s4Start + 40)),
    fps,
    config: { damping: 12, stiffness: 185 },
  });
  const accordionRaw = interpolate(
    frame,
    [TIMELINE.s5Start + 4, TIMELINE.s5End - 8],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );
  const propsRaw = interpolate(
    frame,
    [TIMELINE.s6Start + 6, TIMELINE.s6End - 10],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );
  const stylesRaw = interpolate(
    frame,
    [TIMELINE.s7Start + 8, TIMELINE.s7End - 12],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );
  const orchestratorRaw = spring({
    frame: Math.max(0, frame - (TIMELINE.s8Start + 6)),
    fps,
    config: { damping: 13, stiffness: 180 },
  });
  const playheadRaw = interpolate(
    frame,
    [TIMELINE.s8Start + 16, TIMELINE.s8End - 8],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // Fold interior items cleanly inside when book closes in Scene 10, then pop back with finale burst!
  const interiorGate = interpolate(openProgress, [0.35, 0.85], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // --- CAMERA CHOREOGRAPHY ---
  // Scene 4..8 gentle cinematic dolly in; Scene 9 pull-back & pan left for comparison;
  // Scene 10..11 center back & hero push on finale!
  const compareMove =
    frame >= TIMELINE.s9Start
      ? spring({
          frame: frame - TIMELINE.s9Start,
          fps,
          config: { damping: 18, stiffness: 85 },
        })
      : 0;

  const recenterFinale =
    frame >= TIMELINE.s11Start
      ? spring({
          frame: frame - TIMELINE.s11Start,
          fps,
          config: { damping: 16, stiffness: 95 },
        })
      : 0;

  const stageShiftX =
    compareMove * 330 - recenterFinale * 330;
  const stageScale =
    1 +
    interpolate(frame, [TIMELINE.s4Start, TIMELINE.s8End], [0, 0.05], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }) -
    compareMove * 0.27 +
    recenterFinale * 0.25 +
    finaleBurst * 0.04;

  // --- SCENE 9 COMPARISON ELEMENTS (Legacy Box + ≠ Cutout) ---
  const compareActive = frame >= TIMELINE.s9Start;
  const legacyCompareX =
    interpolate(compareMove, [0, 1], [-520, 145]) - recenterFinale * 420;
  const legacyCompareOpacity = interpolate(recenterFinale, [0.45, 0.95], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const neqSpring =
    frame >= TIMELINE.s9Start + 72 && frame < TIMELINE.s10Start + 8
      ? spring({
          frame: frame - (TIMELINE.s9Start + 72),
          fps,
          config: { damping: 11, stiffness: 240 },
        })
      : 0;
  const neqExit = interpolate(
    frame,
    [TIMELINE.s10Start - 4, TIMELINE.s10Start + 8],
    [1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // --- SCENE 10 FLOOD & SCENE 11 BLAST ---
  const floodProgress = interpolate(
    frame,
    [TIMELINE.s10Start + 14, TIMELINE.s10End - 4],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );
  const blastProgress = interpolate(
    frame,
    [TIMELINE.s11Start + 44, TIMELINE.s11Start + 74],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // Scene 3..9 pillar cards hide when book shuts in Scene 10, then pop back up in Scene 11!
  const firstPillarsOpacity = interpolate(
    frame,
    [TIMELINE.s10Start, TIMELINE.s10Start + 10],
    [1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.woodDark, overflow: 'hidden' }}>
      {/* Procedural tactile soundtrack synced to timeline */}
      <Audio src={staticFile('soundtrack.wav')} volume={0.92} />

      {/* Warm studio wooden desk & spotlight backdrop */}
      <WoodDeskBackdrop finaleGlow={finaleBurst} />

      {/* SCENE 1 (0 - 108): Legacy Crank Box Intro */}
      {isScene1 && (
        <AbsoluteFill
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: interpolate(frame, [TIMELINE.s1End - 8, TIMELINE.s1End], [1, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
          }}
        >
          <div style={{ transform: 'translateY(-40px)' }}>
            <LegacyBox mode="intro" introFrame={frame} scale={1.18} />
          </div>
        </AbsoluteFill>
      )}

      {/* SCENE 2 (108 - 258): Developer <-> Gemini 4 Neon Dialogue & Book Assembly */}
      {isScene2 && <SpeechDialogue localFrame={frame - TIMELINE.s2Start} />}

      {/* SCENES 3..11 (258 - 1146): Pop-Up Book Main Stage + Comparison + Finale */}
      {isMainStage && (
        <AbsoluteFill>
          {/* Left Legacy Box entering during Scene 9 comparison & bursting in Scene 10 */}
          {compareActive && legacyCompareOpacity > 0.01 && (
            <div
              style={{
                position: 'absolute',
                left: legacyCompareX,
                top: 292,
                opacity: legacyCompareOpacity,
                zIndex: 28,
              }}
            >
              <LegacyBox
                mode={frame >= TIMELINE.s10Start ? 'burst' : 'compare'}
                showAverageBanner={frame >= TIMELINE.s9Start + 52 && frame < TIMELINE.s10Start + 12}
                bannerFrame={frame - (TIMELINE.s9Start + 52)}
                burstProgress={floodProgress}
                scale={0.82}
              />
            </div>
          )}

          {/* Bold Coral "≠" Comparison Cutout (Scene 9) */}
          {neqSpring * neqExit > 0.01 && (
            <div
              style={{
                position: 'absolute',
                left: 695,
                top: 525,
                zIndex: 55,
                transform: `scale(${interpolate(neqSpring, [0, 1], [1.9, 1])}) rotate(-5deg)`,
                opacity: neqSpring * neqExit,
                filter: 'drop-shadow(0 18px 22px rgba(0,0,0,0.62))',
              }}
            >
              <div
                style={{
                  width: 118,
                  height: 118,
                  borderRadius: 18,
                  backgroundColor: COLORS.tabs.coral,
                  border: `6px solid ${COLORS.paperCream}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: COLORS.paperCream,
                  fontSize: 78,
                  fontWeight: 900,
                  lineHeight: 1,
                }}
              >
                ≠
              </div>
            </div>
          )}

          {/* Centerpiece Gemini 4 Neon 3D Pop-Up Book Stage */}
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: 72,
              transform: `translateX(calc(-50% + ${stageShiftX}px)) scale(${stageScale})`,
              transformOrigin: 'center 52%',
              zIndex: 25,
            }}
          >
            <PopupStage
              openProgress={openProgress}
              dioramaProgress={dioramaRaw * interiorGate}
              engineerProgress={engineerRaw * interiorGate}
              accordionProgress={accordionRaw * interiorGate}
              propsProgress={propsRaw * interiorGate}
              stylesProgress={stylesRaw * interiorGate}
              orchestratorProgress={orchestratorRaw * interiorGate}
              playheadProgress={playheadRaw * interiorGate}
              finaleMode={finaleBurst > 0.4}
            />

            {/* Scene 3..9 Front 5 Pillar Cards */}
            {firstPillarsOpacity > 0.01 && (
              <div style={{ opacity: firstPillarsOpacity }}>
                <PillarCards
                  appearStartFrame={TIMELINE.s3Start + 28}
                  frame={frame}
                  checkStartFrame={TIMELINE.s8Start + 34}
                  yOffset={-72}
                />
              </div>
            )}
          </div>

          {/* Scene 10 Flood of Bland Grey Output Cards (and Scene 11 Blast Outward) */}
          <FloodCards floodProgress={floodProgress} blastProgress={blastProgress} />

          {/* Scene 11 Triumphant 5 Checked Pillar Cards Rising Above the Clutter! */}
          {frame >= TIMELINE.s11Start + 4 && (
            <PillarCards
              appearStartFrame={TIMELINE.s11Start + 6}
              frame={frame}
              stagger={8}
              checkStartFrame="always"
              yOffset={8}
              scale={1.04}
            />
          )}
        </AbsoluteFill>
      )}

      {/* Hand-Torn Paper Strip Subtitles */}
      <PaperSubtitle />
    </AbsoluteFill>
  );
};
