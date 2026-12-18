import { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  Award,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Flame,
  Heart,
  Pause,
  Pencil,
  Play,
  RotateCcw,
  Sparkles,
  Target,
  TrendingUp,
  Trophy,
  Zap,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

const MAP_W = 640;
const MAP_H = 720;

const ROAD_NODES = [
  {
    id: 'start',
    step: 'START',
    num: 0,
    x: 155,
    y: 82,
    ctrlToNext: { x: 240, y: 92 },
    side: 'left',
    badgeColor: '#94a3b8',
    flagColor: '#7c5cff',
    title: 'START JOURNEY',
    shortDesc: 'Zero coding experience, big dream.',
    story: 'You decide to bet on yourself and learn software development from scratch.',
    achievementTitle: 'FIRST STEP',
    achievementDesc: 'You started your developer journey!',
    xp: 100,
    level: 1,
    hearts: 3,
    days: 1,
    rank: 'BEGINNER',
    icon: Sparkles,
  },
  {
    id: 'learn',
    step: 'LEARN',
    num: 1,
    x: 295,
    y: 162,
    ctrlToNext: { x: 395, y: 185 },
    side: 'left',
    badgeColor: '#7c5cff',
    flagColor: '#7c5cff',
    title: 'LEARN',
    shortDesc: 'Master Java, Spring Boot, React & SQL fundamentals daily.',
    story: 'Late nights watching tutorials, debugging red console errors, and writing your first real projects.',
    achievementTitle: 'CORE BUILDER',
    achievementDesc: 'Learned Java, React & full-stack basics!',
    xp: 450,
    level: 2,
    hearts: 3,
    days: 30,
    rank: 'LEARNER',
    icon: BookOpen,
  },
  {
    id: 'focus',
    step: 'FOCUS',
    num: 2,
    x: 410,
    y: 265,
    ctrlToNext: { x: 335, y: 315 },
    side: 'right',
    badgeColor: '#ef4444',
    flagColor: '#ef4444',
    title: 'DEEP FOCUS',
    shortDesc: 'Cut distractions. Code 3+ deep-work hours every day.',
    story: 'Silence notifications, block weekend noise, and push through tough backend & UI bugs.',
    achievementTitle: 'DEEP FOCUS',
    achievementDesc: 'Eliminated distractions for real work!',
    xp: 900,
    level: 3,
    hearts: 3,
    days: 60,
    rank: 'FOCUSED CODER',
    icon: Target,
  },
  {
    id: 'failure',
    step: 'FAILURE',
    num: 3,
    x: 235,
    y: 375,
    ctrlToNext: { x: 340, y: 410 },
    side: 'left',
    badgeColor: '#f97316',
    flagColor: '#f97316',
    isFailure: true,
    title: 'FAILURE HIT',
    shortDesc: '25 rejections & failed first interview. Use failure as fuel.',
    story: 'Automated rejections hurt and self-doubt creeps in—but instead of quitting, you turn mistakes into a checklist.',
    achievementTitle: 'RESILIENT HEART',
    achievementDesc: 'Survived rejection without quitting!',
    xp: 1200,
    level: 4,
    hearts: 1,
    days: 90,
    rank: 'FIGHTER',
    icon: AlertTriangle,
  },
  {
    id: 'discipline',
    step: 'DISCIPLINE',
    num: 4,
    x: 392,
    y: 482,
    ctrlToNext: { x: 335, y: 540 },
    side: 'right',
    badgeColor: '#22c55e',
    flagColor: '#22c55e',
    title: 'DISCIPLINE',
    shortDesc: '6:00 AM coding habit even when motivation disappears.',
    story: 'No excuses. You wake up early, solve DSA problems, refactor AutoVerse, and push commits every single day.',
    achievementTitle: 'IRON DISCIPLINE',
    achievementDesc: '30-day early-morning coding streak!',
    xp: 1750,
    level: 6,
    hearts: 2,
    days: 125,
    rank: 'BUILDER',
    icon: Flame,
  },
  {
    id: 'consistency',
    step: 'CONSISTENCY',
    num: 5,
    x: 258,
    y: 582,
    ctrlToNext: { x: 325, y: 638 },
    side: 'left',
    badgeColor: '#0ea5e9',
    flagColor: '#0ea5e9',
    title: 'CONSISTENCY',
    shortDesc: 'Months of silent struggle & green GitHub commits compound.',
    story: '45 rejections could not stop you. Mock interviews, clean REST APIs, and daily effort sharpen your edge.',
    achievementTitle: 'UNSTOPPABLE',
    achievementDesc: 'Compounded daily effort into mastery!',
    xp: 2200,
    level: 8,
    hearts: 3,
    days: 160,
    rank: 'ENGINEER READY',
    icon: TrendingUp,
  },
  {
    id: 'success',
    step: 'BIG SUCCESS',
    num: 6,
    x: 415,
    y: 662,
    ctrlToNext: null,
    side: 'left',
    isSuccess: true,
    badgeColor: '#eab308',
    flagColor: '#eab308',
    title: 'BIG SUCCESS!',
    shortDesc: 'Dream Full-Stack Software Engineer Offer Unlocked!',
    story: 'After struggle, focus, failure, discipline, and consistency—your offer letter arrives. Your life changes forever!',
    achievementTitle: 'DREAM JOB UNLOCKED',
    achievementDesc: 'Reached Big Success through persistence!',
    xp: 2500,
    level: 10,
    hearts: 3,
    days: 180,
    rank: 'SOFTWARE ENGINEER',
    icon: Trophy,
  },
];

function buildRoadPathD() {
  let d = `M ${ROAD_NODES[0].x} ${ROAD_NODES[0].y}`;
  for (let i = 0; i < ROAD_NODES.length - 1; i += 1) {
    const cur = ROAD_NODES[i];
    const next = ROAD_NODES[i + 1];
    d += ` Q ${cur.ctrlToNext.x} ${cur.ctrlToNext.y} ${next.x} ${next.y}`;
  }
  return d;
}

const FULL_ROAD_PATH = buildRoadPathD();

function quadBezierPoint(p0, ctrl, p1, t) {
  const u = 1 - t;
  return {
    x: u * u * p0.x + 2 * u * t * ctrl.x + t * t * p1.x,
    y: u * u * p0.y + 2 * u * t * ctrl.y + t * t * p1.y,
  };
}

/** Pixel-Art Hero Character SVG with walking leg animation */
function PixelWalkerSprite({ isWalking, facingLeft, isFailure, isVictory }) {
  return (
    <g
      transform={`scale(${facingLeft ? -1 : 1}, 1)`}
      className={isFailure ? 'rpg-sprite-shake' : isWalking ? 'rpg-sprite-walk' : ''}
    >
      {/* Victory Aura */}
      {isVictory && (
        <circle
          cx="0"
          cy="-18"
          r="26"
          fill="url(#victoryAura)"
          opacity="0.7"
          className="rpg-aura-pulse"
        />
      )}
      {/* Ground Shadow */}
      <ellipse cx="0" cy="4" rx="13" ry="5" fill="rgba(0,0,0,0.48)" />
      {/* Backpack */}
      <rect x="-12" y="-23" width="6" height="14" rx="2" fill="#475569" stroke="#0f172a" strokeWidth="1.5" />
      {/* Legs */}
      <rect
        x="-6"
        y="-9"
        width="5"
        height="11"
        rx="1.5"
        fill="#1e293b"
        stroke="#0f172a"
        strokeWidth="1.2"
        className={isWalking ? 'rpg-leg-left' : ''}
      />
      <rect
        x="1"
        y="-9"
        width="5"
        height="11"
        rx="1.5"
        fill="#334155"
        stroke="#0f172a"
        strokeWidth="1.2"
        className={isWalking ? 'rpg-leg-right' : ''}
      />
      {/* Torso / Hoodie */}
      <rect
        x="-8"
        y="-25"
        width="16"
        height="17"
        rx="3"
        fill={isFailure ? '#dc2626' : isVictory ? '#eab308' : '#3b82f6'}
        stroke="#0f172a"
        strokeWidth="1.8"
      />
      {/* Hoodie Pocket / Stripe */}
      <rect x="-4" y="-17" width="8" height="6" rx="1.5" fill="rgba(255,255,255,0.22)" />
      {/* Head */}
      <rect
        x="-8"
        y="-40"
        width="16"
        height="15"
        rx="4"
        fill="#f1c29b"
        stroke="#0f172a"
        strokeWidth="1.8"
      />
      {/* Hair */}
      <path
        d="M-9 -35 C-9 -43, 9 -43, 9 -35 L8 -33 L-8 -33 Z"
        fill="#1e1b2e"
        stroke="#0f172a"
        strokeWidth="1.3"
      />
      {/* Eyes */}
      <rect x="0" y="-33" width="2.5" height="3" rx="0.8" fill="#0f172a" />
      <rect x="4.5" y="-33" width="2.5" height="3" rx="0.8" fill="#0f172a" />
      {/* Crown when Victory */}
      {isVictory && (
        <path
          d="M-6 -42 L-6 -49 L-2 -45 L0 -51 L2 -45 L6 -49 L6 -42 Z"
          fill="#facc15"
          stroke="#713f12"
          strokeWidth="1.2"
        />
      )}
    </g>
  );
}

export default function CareerJourneyGame({ onOpenHireModal }) {
  const { data, isAdmin, openAdminAtTab } = usePortfolio();
  const sectionRef = useRef(null);

  const [activeNodeIdx, setActiveNodeIdx] = useState(0);
  const [walkerPos, setWalkerPos] = useState({ x: ROAD_NODES[0].x, y: ROAD_NODES[0].y });
  const [facingLeft, setFacingLeft] = useState(false);
  const [isWalking, setIsWalking] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasAutoStarted, setHasAutoStarted] = useState(false);
  const [speed, setSpeed] = useState(1); // 1x or 2x

  const activeNode = ROAD_NODES[activeNodeIdx];
  const isFinished = activeNodeIdx === ROAD_NODES.length - 1 && !isWalking;

  // Auto-start game automatically when section scrolls into view
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || hasAutoStarted) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setHasAutoStarted(true);
          setIsPlaying(true);
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [hasAutoStarted]);

  // Real-time automatic walking + continuous loop engine
  useEffect(() => {
    if (!isPlaying) return undefined;

    let rafId = null;
    let pauseTimer = null;

    // When reaching BIG SUCCESS, stay at the treasure chest for a few seconds, then return to START and repeat continuously
    if (activeNodeIdx >= ROAD_NODES.length - 1) {
      const victoryHoldMs = speed === 2 ? 2000 : 3800;
      pauseTimer = setTimeout(() => {
        setIsWalking(false);
        setFacingLeft(false);
        setActiveNodeIdx(0);
        setWalkerPos({ x: ROAD_NODES[0].x, y: ROAD_NODES[0].y });
      }, victoryHoldMs);

      return () => clearTimeout(pauseTimer);
    }

    const pauseMs = speed === 2 ? 1050 : 2100;
    const walkMs = speed === 2 ? 620 : 1200;

    pauseTimer = setTimeout(() => {
      const from = ROAD_NODES[activeNodeIdx];
      const nextIdx = activeNodeIdx + 1;
      const to = ROAD_NODES[nextIdx];
      const ctrl = from.ctrlToNext;

      setIsWalking(true);
      setFacingLeft(to.x < from.x);

      const startTime = performance.now();
      const stepFrame = (now) => {
        const rawT = Math.min(1, (now - startTime) / walkMs);
        // Smooth easeInOutSine
        const t = -(Math.cos(Math.PI * rawT) - 1) / 2;
        const pt = quadBezierPoint(from, ctrl, to, t);
        setWalkerPos(pt);

        if (rawT < 1) {
          rafId = requestAnimationFrame(stepFrame);
        } else {
          setIsWalking(false);
          setActiveNodeIdx(nextIdx);
        }
      };

      rafId = requestAnimationFrame(stepFrame);
    }, pauseMs);

    return () => {
      clearTimeout(pauseTimer);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [isPlaying, activeNodeIdx, speed]);

  const handleRestart = () => {
    setIsWalking(false);
    setActiveNodeIdx(0);
    setWalkerPos({ x: ROAD_NODES[0].x, y: ROAD_NODES[0].y });
    setFacingLeft(false);
    setIsPlaying(true);
  };

  const handleJumpToNode = (idx) => {
    setIsWalking(false);
    setActiveNodeIdx(idx);
    setWalkerPos({ x: ROAD_NODES[idx].x, y: ROAD_NODES[idx].y });
    setFacingLeft(false);
  };

  const xpPercent = Math.round((activeNode.xp / 2500) * 100);
  const ActiveIcon = activeNode.icon;

  return (
    <section id="journey-game" ref={sectionRef} className="rpg-game-section">
      <div className="container">
        {/* Section Pill Header */}
        <div className="section-header-center" style={{ marginBottom: 28 }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              flexWrap: 'wrap',
              justifyContent: 'center',
            }}
          >
            <span className="section-pill">
              <Zap size={12} /> INTERACTIVE REAL-LIFE ROAD GAME
            </span>
            {isAdmin && (
              <button
                type="button"
                className="admin-inline-chip"
                onClick={() => openAdminAtTab('sections')}
              >
                <Pencil size={12} /> Toggle Game
              </button>
            )}
          </div>
          <h2 className="section-title-center">Watch the Journey From Start to Success</h2>
        </div>

        {/* Main RPG Game Frame */}
        <div className="rpg-console-frame">
          {/* Top RPG HUD Header */}
          <div className="rpg-hud-top">
            {/* Player 1 Card */}
            <div className="rpg-hud-box rpg-player-box">
              <img
                src={data.hero.profileImage || '/images/IMG_20261028_110432.png'}
                alt={data.hero.name || 'Kamalesh'}
                className="rpg-player-avatar"
              />
              <div>
                <div className="rpg-pixel-sm" style={{ color: '#94a3b8' }}>
                  PLAYER 1 • {data.hero.name || 'KAMALESH'}
                </div>
                <div className="rpg-hearts-row" aria-label={`${activeNode.hearts} of 3 hearts`}>
                  {[1, 2, 3].map((h) => (
                    <Heart
                      key={h}
                      size={14}
                      fill={h <= activeNode.hearts ? '#ef4444' : 'transparent'}
                      color={h <= activeNode.hearts ? '#ef4444' : '#475569'}
                    />
                  ))}
                  <span className="rpg-pixel-sm" style={{ marginLeft: 4, color: '#e2e8f0' }}>
                    LVL {activeNode.level}
                  </span>
                </div>
                <div className="rpg-mini-bar">
                  <div className="rpg-mini-bar-fill" style={{ width: `${xpPercent}%` }} />
                </div>
              </div>
            </div>

            {/* Center Retro Banner Title */}
            <div className="rpg-banner-center">
              <div className="rpg-banner-kicker">THE ROAD TO</div>
              <div className="rpg-banner-main">BIG SUCCESS</div>
              <div className="rpg-banner-sub">★ LEARN • FOCUS • FAIL • DISCIPLINE • WIN ★</div>
            </div>

            {/* Goal Box */}
            <div className="rpg-hud-box rpg-goal-box">
              <div className="rpg-pixel-sm" style={{ color: '#94a3b8' }}>
                GOAL
              </div>
              <div className="rpg-goal-value">
                <Trophy size={16} color="#facc15" />
                <span>DREAM JOB</span>
              </div>
            </div>
          </div>

          {/* Controls Strip */}
          <div className="rpg-controls-strip">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <button
                type="button"
                className="rpg-ctrl-btn primary"
                onClick={() => {
                  if (isFinished && !isPlaying) {
                    handleRestart();
                  } else {
                    setIsPlaying((prev) => !prev);
                  }
                }}
              >
                {isPlaying ? <Pause size={14} /> : <Play size={14} />}
                <span>
                  {isPlaying
                    ? 'Pause Auto-Run'
                    : isFinished
                    ? 'Play Again'
                    : 'Auto-Run Game'}
                </span>
              </button>

              <button
                type="button"
                className="rpg-ctrl-btn"
                onClick={() => setSpeed((s) => (s === 1 ? 2 : 1))}
              >
                <Zap size={14} />
                <span>Speed: {speed}x</span>
              </button>

              <button type="button" className="rpg-ctrl-btn" onClick={handleRestart}>
                <RotateCcw size={14} />
                <span>Restart</span>
              </button>
            </div>

            <div className="rpg-live-status">
              <span
                className="rpg-status-dot"
                style={{
                  background: isPlaying ? '#22c55e' : isFinished ? '#eab308' : '#94a3b8',
                }}
              />
              <span>
                {isWalking
                  ? `Walking to ${ROAD_NODES[Math.min(activeNodeIdx + 1, ROAD_NODES.length - 1)].step}...`
                  : isFinished
                  ? 'Destination Reached: Offer Unlocked!'
                  : `At Step: ${activeNode.step} (Day ${activeNode.days})`}
              </span>
            </div>
          </div>

          {/* Main Game Area: Adventure Map + Right Achievements Panel */}
          <div className="rpg-main-layout">
            {/* Left: Adventure Terrain Map */}
            <div className="rpg-map-stage">
              <svg
                viewBox={`0 0 ${MAP_W} ${MAP_H}`}
                className="rpg-map-svg"
                role="img"
                aria-label="Animated RPG road showing journey from Start to Big Success"
              >
                <defs>
                  <linearGradient id="grassGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0f2922" />
                    <stop offset="50%" stopColor="#0d231d" />
                    <stop offset="100%" stopColor="#091a16" />
                  </linearGradient>
                  <linearGradient id="riverGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#0284c7" />
                    <stop offset="100%" stopColor="#0ea5e9" />
                  </linearGradient>
                  <linearGradient id="roadBorderGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#92400e" />
                    <stop offset="100%" stopColor="#78350f" />
                  </linearGradient>
                  <linearGradient id="roadFillGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#fde68a" />
                    <stop offset="100%" stopColor="#f59e0b" />
                  </linearGradient>
                  <radialGradient id="victoryAura" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#facc15" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#facc15" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Base Terrain */}
                <rect width={MAP_W} height={MAP_H} rx="14" fill="url(#grassGrad)" />

                {/* Subtle Terrain Hills / Plateaus */}
                <path
                  d="M0 140 Q140 105 260 145 T640 120 L640 0 L0 0 Z"
                  fill="#133329"
                  opacity="0.7"
                />
                <path
                  d="M0 440 Q210 400 420 445 T640 420 L640 720 L0 720 Z"
                  fill="#0a201b"
                  opacity="0.65"
                />

                {/* Waterfall & River Stream winding across map */}
                <rect x="18" y="100" width="24" height="120" rx="6" fill="#38bdf8" opacity="0.75" />
                <path
                  d="M28 205 C140 245, 450 280, 495 345 C530 400, 150 470, 165 560 C175 620, 260 665, 290 720"
                  fill="none"
                  stroke="#0369a1"
                  strokeWidth="36"
                  strokeLinecap="round"
                  opacity="0.85"
                />
                <path
                  d="M28 205 C140 245, 450 280, 495 345 C530 400, 150 470, 165 560 C175 620, 260 665, 290 720"
                  fill="none"
                  stroke="url(#riverGrad)"
                  strokeWidth="22"
                  strokeLinecap="round"
                  className="rpg-river-flow"
                />

                {/* Top-Right Destination Castle Silhouette */}
                <g transform="translate(505, 26)">
                  <rect x="14" y="34" width="76" height="54" fill="#334155" stroke="#0f172a" strokeWidth="2.5" />
                  <rect x="6" y="24" width="22" height="64" fill="#475569" stroke="#0f172a" strokeWidth="2" />
                  <rect x="76" y="24" width="22" height="64" fill="#475569" stroke="#0f172a" strokeWidth="2" />
                  <polygon points="4,24 17,4 30,24" fill="#3b82f6" stroke="#0f172a" strokeWidth="2" />
                  <polygon points="74,24 87,4 100,24" fill="#3b82f6" stroke="#0f172a" strokeWidth="2" />
                  <polygon points="36,34 52,8 68,34" fill="#6366f1" stroke="#0f172a" strokeWidth="2" />
                  <path d="M42 88 L42 62 C42 54, 62 54, 62 62 L62 88 Z" fill="#f59e0b" stroke="#0f172a" strokeWidth="2" />
                </g>

                {/* Pine Trees scattered naturally around terrain */}
                {[
                  [68, 52],
                  [92, 245],
                  [545, 210],
                  [570, 385],
                  [82, 468],
                  [552, 540],
                  [95, 650],
                ].map(([tx, ty], i) => (
                  <g key={i} transform={`translate(${tx}, ${ty})`}>
                    <rect x="-4" y="10" width="8" height="12" fill="#78350f" />
                    <polygon points="0,-24 -18,4 18,4" fill="#15803d" stroke="#052e16" strokeWidth="1.8" />
                    <polygon points="0,-12 -22,12 22,12" fill="#166534" stroke="#052e16" strokeWidth="1.8" />
                  </g>
                ))}

                {/* Golden Winding Stone Road */}
                <path
                  d={FULL_ROAD_PATH}
                  fill="none"
                  stroke="url(#roadBorderGrad)"
                  strokeWidth="30"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d={FULL_ROAD_PATH}
                  fill="none"
                  stroke="url(#roadFillGrad)"
                  strokeWidth="20"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d={FULL_ROAD_PATH}
                  fill="none"
                  stroke="#fef3c7"
                  strokeWidth="3"
                  strokeDasharray="10 12"
                  strokeLinecap="round"
                  opacity="0.7"
                />

                {/* Wooden Signpost at START */}
                <g transform="translate(214, 64)">
                  <rect x="-3" y="0" width="6" height="22" fill="#78350f" />
                  <rect x="-28" y="-16" width="56" height="20" rx="4" fill="#92400e" stroke="#451a03" strokeWidth="2" />
                  <text
                    x="0"
                    y="-2"
                    textAnchor="middle"
                    fill="#fef3c7"
                    fontSize="10"
                    fontWeight="800"
                    fontFamily="Silkscreen, monospace"
                  >
                    START
                  </text>
                </g>

                {/* Waypoint Pads & Flags */}
                {ROAD_NODES.map((node, idx) => {
                  const visited = idx <= activeNodeIdx;
                  const isCurrent = idx === activeNodeIdx;
                  return (
                    <g
                      key={node.id}
                      transform={`translate(${node.x}, ${node.y})`}
                      style={{ cursor: 'pointer' }}
                      onClick={() => handleJumpToNode(idx)}
                    >
                      {/* Glowing Pad */}
                      <ellipse
                        cx="0"
                        cy="2"
                        rx={isCurrent ? 23 : 19}
                        ry={isCurrent ? 11 : 9}
                        fill={visited ? node.flagColor : '#334155'}
                        opacity={isCurrent ? 0.45 : 0.25}
                      />
                      <ellipse
                        cx="0"
                        cy="2"
                        rx="15"
                        ry="7"
                        fill={visited ? '#fef3c7' : '#475569'}
                        stroke={visited ? node.flagColor : '#1e293b'}
                        strokeWidth="2.5"
                      />

                      {/* Flagpole for steps 1..5 */}
                      {node.num > 0 && !node.isSuccess && (
                        <g transform="translate(14, -4)">
                          <rect x="-1.5" y="-34" width="3" height="36" fill="#e2e8f0" stroke="#0f172a" strokeWidth="1" />
                          <path
                            d="M1 -33 L27 -24 L1 -15 Z"
                            fill={visited ? node.flagColor : '#475569'}
                            stroke="#0f172a"
                            strokeWidth="1.5"
                          />
                          <text
                            x="9"
                            y="-21"
                            textAnchor="middle"
                            fill="#ffffff"
                            fontSize="9"
                            fontWeight="800"
                            fontFamily="Silkscreen, monospace"
                          >
                            {node.num}
                          </text>
                        </g>
                      )}

                      {/* Treasure Chest at BIG SUCCESS (Node 6) */}
                      {node.isSuccess && (
                        <g transform="translate(36, -6)">
                          {/* Chest Base */}
                          <rect
                            x="-22"
                            y="-12"
                            width="44"
                            height="26"
                            rx="4"
                            fill="#92400e"
                            stroke="#451a03"
                            strokeWidth="2.2"
                          />
                          {/* Chest Gold Lid */}
                          <path
                            d={
                              isFinished
                                ? 'M-24 -18 L24 -18 L20 -30 L-20 -30 Z'
                                : 'M-23 -12 L23 -12 L20 -24 L-20 -24 Z'
                            }
                            fill="#b45309"
                            stroke="#451a03"
                            strokeWidth="2.2"
                          />
                          {/* Gold Coins Glowing Inside when Finished */}
                          {isFinished && (
                            <g>
                              <ellipse cx="0" cy="-14" rx="17" ry="6" fill="#facc15" />
                              <circle cx="-8" cy="-17" r="4" fill="#fde047" />
                              <circle cx="0" cy="-19" r="4.5" fill="#fde047" />
                              <circle cx="9" cy="-16" r="4" fill="#fde047" />
                            </g>
                          )}
                          <rect x="-4" y="-14" width="8" height="10" rx="1.5" fill="#facc15" stroke="#713f12" strokeWidth="1.3" />
                        </g>
                      )}
                    </g>
                  );
                })}

                {/* Animated Walking Hero Character */}
                <g transform={`translate(${walkerPos.x}, ${walkerPos.y})`}>
                  <PixelWalkerSprite
                    isWalking={isWalking}
                    facingLeft={facingLeft}
                    isFailure={Boolean(activeNode.isFailure && !isWalking)}
                    isVictory={Boolean(activeNode.isSuccess && !isWalking)}
                  />
                </g>
              </svg>

              {/* Desktop / Laptop Floating Milestone Cards beside each flag */}
              <div className="rpg-map-cards-layer">
                {ROAD_NODES.filter((n) => n.num > 0).map((node) => {
                  const idx = ROAD_NODES.findIndex((r) => r.id === node.id);
                  const isActive = idx === activeNodeIdx;
                  const isDone = idx < activeNodeIdx;
                  const topPct = (node.y / MAP_H) * 100;
                  const isLeft = node.side === 'left';

                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => handleJumpToNode(idx)}
                      className={`rpg-node-card ${isLeft ? 'left' : 'right'} ${
                        isActive ? 'active' : ''
                      } ${isDone ? 'done' : ''} ${node.isFailure && isActive ? 'failure' : ''}`}
                      style={{
                        top: `${Math.min(81, Math.max(12, topPct - 6))}%`,
                      }}
                    >
                      <span
                        className="rpg-node-num"
                        style={{ background: node.badgeColor }}
                      >
                        {node.num}
                      </span>
                      <div style={{ textAlign: 'left', minWidth: 0 }}>
                        <div className="rpg-node-title">{node.title}</div>
                        <div className="rpg-node-desc">{node.shortDesc}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Sidebar: Live Achievement Unlocked + Achievements List */}
            <div className="rpg-side-panel">
              {/* Mobile/Tablet Active Story Spotlight (shown prominently when map overlays hide) */}
              <div className="rpg-spotlight-card">
                <div className="rpg-spotlight-head">
                  <span
                    className="rpg-spotlight-badge"
                    style={{
                      background: `${activeNode.badgeColor}25`,
                      color: activeNode.badgeColor,
                      borderColor: `${activeNode.badgeColor}60`,
                    }}
                  >
                    <ActiveIcon size={13} />
                    <span>
                      {activeNode.num === 0
                        ? 'START'
                        : `STEP ${activeNode.num}: ${activeNode.step}`}
                    </span>
                  </span>
                  <span className="rpg-pixel-sm" style={{ color: '#94a3b8' }}>
                    DAY {activeNode.days}
                  </span>
                </div>
                <h3 className="rpg-spotlight-title">{activeNode.title}</h3>
                <p className="rpg-spotlight-story">{activeNode.story}</p>
              </div>

              {/* Achievement Unlocked Live Popup */}
              <div
                className={`rpg-unlocked-box ${
                  activeNode.isFailure ? 'failure' : activeNode.isSuccess ? 'victory' : ''
                }`}
              >
                <div className="rpg-pixel-sm" style={{ color: '#facc15', marginBottom: 8 }}>
                  {activeNode.isFailure ? 'SETBACK SURVIVED' : 'ACHIEVEMENT UNLOCKED'}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div className="rpg-trophy-box">
                    <ActiveIcon size={22} color="#facc15" />
                  </div>
                  <div>
                    <div className="rpg-unlocked-name">{activeNode.achievementTitle}</div>
                    <div className="rpg-unlocked-desc">{activeNode.achievementDesc}</div>
                  </div>
                </div>
              </div>

              {/* Achievements Checklist */}
              <div className="rpg-achievements-list">
                <div className="rpg-pixel-sm" style={{ color: '#cbd5e1', marginBottom: 10 }}>
                  ACHIEVEMENTS
                </div>
                {ROAD_NODES.filter((n) => n.num > 0).map((node) => {
                  const idx = ROAD_NODES.findIndex((r) => r.id === node.id);
                  const unlocked = idx <= activeNodeIdx;
                  const IconComp = node.icon;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => handleJumpToNode(idx)}
                      className={`rpg-ach-row ${unlocked ? 'unlocked' : ''}`}
                    >
                      <span
                        className="rpg-ach-shield"
                        style={{
                          background: unlocked ? `${node.badgeColor}28` : 'rgba(15,23,42,0.7)',
                          borderColor: unlocked ? node.badgeColor : '#334155',
                          color: unlocked ? node.badgeColor : '#64748b',
                        }}
                      >
                        {unlocked ? <CheckCircle2 size={14} /> : <IconComp size={14} />}
                      </span>
                      <div style={{ textAlign: 'left', minWidth: 0 }}>
                        <div className="rpg-ach-title">{node.achievementTitle}</div>
                        <div className="rpg-ach-sub">{node.shortDesc}</div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {isFinished && (
                <button
                  type="button"
                  className="btn-primary"
                  style={{ width: '100%' }}
                  onClick={onOpenHireModal}
                >
                  <Briefcase size={15} />
                  <span>Hire {data.hero.name || 'Kamalesh'}</span>
                </button>
              )}
            </div>
          </div>

          {/* Bottom RPG Status Bar */}
          <div className="rpg-hud-bottom">
            <div className="rpg-quote-box">
              <Award size={20} color="#facc15" style={{ flexShrink: 0 }} />
              <span>
                This isn&apos;t luck. It&apos;s discipline &amp; consistency. You can do this!
              </span>
            </div>

            <div className="rpg-xp-box">
              <span className="rpg-pixel-sm" style={{ color: '#22c55e' }}>
                XP
              </span>
              <div className="rpg-xp-track">
                <div className="rpg-xp-fill" style={{ width: `${xpPercent}%` }} />
              </div>
              <span className="rpg-pixel-sm" style={{ color: '#e2e8f0' }}>
                {activeNode.xp}/2500
              </span>
            </div>

            <div className="rpg-rank-box">
              <div>
                <div className="rpg-pixel-sm" style={{ color: '#94a3b8' }}>
                  RANK • DAY {activeNode.days}
                </div>
                <div className="rpg-rank-name">{activeNode.rank}</div>
              </div>
              <div className="rpg-crown-badge">
                <Trophy size={16} color="#facc15" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
