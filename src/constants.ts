export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;
export const TOTAL_FRAMES = 1146; // 38.20s @ 30fps (matches reference video)

export const COLORS = {
  woodDark: '#1A1108',
  woodMid: '#3A2512',
  woodWarm: '#5C3B1E',
  paperCream: '#F4E9D4',
  paperWarm: '#E8D8B8',
  paperShadow: '#CBB896',
  cardboard: '#C7B89E',
  cardboardSide: '#9B8D76',
  cardboardTop: '#DDD0B8',
  navyCover: '#152C49',
  navyDeep: '#0D1E34',
  goldFoil: '#E5B44B',
  goldLight: '#F7D782',
  inkDark: '#1E1A16',
  inkMuted: '#4A433B',
  stampRed: '#D93B30',
  neonCyan: '#3CE8F5',
  neonViolet: '#9A63FF',
  tabs: {
    green: '#2D8A68',
    amber: '#E5A22E',
    coral: '#E05A3A',
    blue: '#2B6CB0',
    purple: '#7B3FA0',
  },
} as const;

export const TIMELINE = {
  // Scene 1: Legacy box prompt -> crank -> rejected dull card
  s1Start: 0,
  s1End: 108, // 3.6s

  // Scene 2: Flat book + developer vs Gemini 4 Neon bubbles + sheets + cover close
  s2Start: 108,
  s2End: 258, // 8.6s

  // Scene 3: Book opens 90deg upright + 5 pillar cards pop up
  s3Start: 258,
  s3End: 348, // 11.6s

  // Scene 4: Diorama backdrop + moon + village + neon lighthouse + engineer cutout
  s4Start: 348,
  s4End: 426, // 14.2s

  // Scene 5: 4-panel accordion unfolds (LOW / MEDIUM / HIGH / XHIGH)
  s5Start: 426,
  s5End: 504, // 16.8s

  // Scene 6: 4 miniature 3D paper props pop up in front of accordion
  s6Start: 504,
  s6End: 585, // 19.5s

  // Scene 7: 4 visual style headers + multimodal style transformation
  s7Start: 585,
  s7End: 684, // 22.8s

  // Scene 8: Orchestrator gramophone + signal waves + playhead + 5 red checkmarks
  s8Start: 684,
  s8End: 786, // 26.2s

  // Scene 9: Camera pulls back left: Legacy box (顾此失彼) ≠ Gemini 4 Neon pop-up book
  s9Start: 786,
  s9End: 918, // 30.6s

  // Scene 10: Book folds shut, Legacy box bursts open flooding desk with bland grey cards
  s10Start: 918,
  s10End: 1008, // 33.6s

  // Scene 11: 5 checked pillar cards rise through clutter -> Book explodes open in full glory!
  s11Start: 1008,
  s11End: 1146, // 38.2s
} as const;

export interface PillarItem {
  id: string;
  label: string;
  sub: string;
  color: string;
  icon: 'brain' | 'window' | 'bolt' | 'prism' | 'swarm';
}

export const PILLARS: PillarItem[] = [
  {
    id: 'reasoning',
    label: '深度推理',
    sub: '4 档思考',
    color: COLORS.tabs.green,
    icon: 'brain',
  },
  {
    id: 'context',
    label: '1M 窗口',
    sub: '统一吞吐',
    color: COLORS.tabs.amber,
    icon: 'window',
  },
  {
    id: 'speed',
    label: '极速高效',
    sub: '3×快·-40%费',
    color: COLORS.tabs.coral,
    icon: 'bolt',
  },
  {
    id: 'multimodal',
    label: '跨模态',
    sub: '低幻觉洞察',
    color: COLORS.tabs.blue,
    icon: 'prism',
  },
  {
    id: 'agent',
    label: '智能体编排',
    sub: '并行调度',
    color: COLORS.tabs.purple,
    icon: 'swarm',
  },
];

export interface AccordionPanelSpec {
  index: number;
  tag: string;
  level: string;
  styleTitle: string;
  styleType: 'silhouette' | 'halftone' | 'pixel' | 'neon';
  propType: 'rocket' | 'vault' | 'terminal' | 'orbit';
  propLabel: string;
}

export const ACCORDION_PANELS: AccordionPanelSpec[] = [
  {
    index: 0,
    tag: '档位 1',
    level: 'LOW',
    styleTitle: '代码',
    styleType: 'silhouette',
    propType: 'rocket',
    propLabel: '3× 极速',
  },
  {
    index: 1,
    tag: '档位 2',
    level: 'MEDIUM',
    styleTitle: '文档',
    styleType: 'halftone',
    propType: 'vault',
    propLabel: '1M 缓存',
  },
  {
    index: 2,
    tag: '档位 3',
    level: 'HIGH',
    styleTitle: '音视频',
    styleType: 'pixel',
    propType: 'terminal',
    propLabel: '全仓重构',
  },
  {
    index: 3,
    tag: '档位 4',
    level: 'XHIGH',
    styleTitle: '霓虹编排',
    styleType: 'neon',
    propType: 'orbit',
    propLabel: '集群协同',
  },
];

export interface SubtitleCue {
  start: number;
  end: number;
  text: string;
}

export const SUBTITLES: SubtitleCue[] = [
  { start: 6, end: 102, text: '面对复杂工程，传统模型总在速度与深度间妥协' },
  { start: 112, end: 184, text: '而 Gemini 4 Neon 打破了这道边界' },
  { start: 186, end: 254, text: '将前沿智慧装进轻快高效的立体引擎' },
  { start: 262, end: 344, text: '五大核心能力，从不同维度协同发力' },
  { start: 350, end: 422, text: '在推理深度与执行速度之间，精准命中黄金平衡点' },
  { start: 428, end: 500, text: '四档可调思考深度，按任务难度弹性扩展算力' },
  { start: 506, end: 581, text: '坐拥百万级统一上下文，速度提升三倍、成本直降四成' },
  { start: 587, end: 636, text: '代码、文档、图表与音视频' },
  { start: 638, end: 681, text: '跨模态理解一次贯通、极低幻觉' },
  { start: 686, end: 736, text: '在 Antigravity 中化身主控编排器' },
  { start: 738, end: 782, text: '并行调度子智能体，丝滑响应中途纠偏' },
  { start: 790, end: 854, text: '不再在昂贵迟缓与浅层敷衍间妥协' },
  { start: 856, end: 914, text: 'Gemini 4 Neon 重新定义日常生产力的上限' },
  { start: 922, end: 1004, text: '当普通 AI 生成已不再稀缺的今天' },
  { start: 1012, end: 1076, text: '兼顾前沿深度、百万视野与极速成本' },
  { start: 1078, end: 1142, text: '这正是 Gemini 4 Neon 脱颖而出的理由' },
];

export const FONT_STACK =
  '"Noto Serif SC", "Source Han Serif SC", "Songti SC", "Microsoft YaHei", "PingFang SC", serif';
export const SANS_STACK =
  '"PingFang SC", "Microsoft YaHei", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif';
export const MONO_STACK =
  '"JetBrains Mono", "Cascadia Code", "Consolas", monospace';
