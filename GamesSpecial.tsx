import React, { useState, useMemo } from 'react';
import {
  CheckCircle2,
  Lock,
  Unlock,
  Volume2,
  Trophy,
  Sparkles,
  Award,
  KeyRound,
  Shuffle,
} from 'lucide-react';
import { ASSETS, GameComponentProps } from './types';
import {
  DIFF_SCENES,
  DIFF_USEFUL_PHRASES,
  DiffScene,
  GRAMMAR_TOPICS,
  GRAMMAR_ITEMS,
  ESCAPE_ROOMS,
  PREFIERES_DATA,
  PREFIERES_FRAMES,
  randomEncouragement,
} from './dataSpecialGames';
import { THREE_CLUES_RIDDLES, BLITZ_QUESTIONS } from './dataBlitzClues';
import { generateMathChallenge, MYSTERY_NUMBER_RIDDLES, SEQUENCES_DATA } from './dataNumbersMath';
import { FOOTBALL_TASKS, TRUE_FALSE_DATA, WHO_AM_I_DATA } from './dataGamesPart1';
import { numberToSpanish, numberToArmenian } from './dictionary';
import { soundEngine } from './sound';
import { EsText, GameControlBar, ProgressiveSupportBox } from './uiShared';

// ================= GAME 15: ENCUENTRA LAS DIFERENCIAS (7 DUAL-SVG SCENES) =================
const SceneSvgArtwork: React.FC<{ sceneId: DiffScene['id']; variant: 1 | 2 }> = ({ sceneId, variant }) => {
  const isV2 = variant === 2;

  if (sceneId === 'estadio') {
    return (
      <svg viewBox="0 0 200 130" className="w-full h-full">
        <rect width="200" height="72" fill="#0F172A" />
        {/* Moon (diff 6: only in v1) */}
        {!isV2 && <circle cx="32" cy="30" r="10" fill="#FDE68A" />}
        {/* Scoreboard (diff 3) */}
        <rect x="74" y="12" width="52" height="22" rx="4" fill="#1E293B" stroke="#F59E0B" strokeWidth="1.5" />
        <text x="100" y="27" textAnchor="middle" fill="#FDE68A" fontSize="11" fontWeight="800">
          {isV2 ? '7 - 0' : '3 - 1'}
        </text>
        {/* Floodlight right (diff 4) */}
        <rect x="158" y="14" width="16" height="10" rx="2" fill="#334155" />
        <circle cx="163" cy="19" r="2.2" fill="#FEF08A" />
        {!isV2 && <circle cx="170" cy="19" r="2.2" fill="#FEF08A" />}
        <line x1="166" y1="24" x2="166" y2="72" stroke="#475569" strokeWidth="2.5" />
        {/* Stands */}
        <rect x="0" y="54" width="200" height="18" fill="#1E293B" />
        {/* Pitch */}
        <rect x="0" y="72" width="200" height="58" fill="#15803D" />
        <line x1="100" y1="72" x2="100" y2="130" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="1.5" />
        <circle cx="100" cy="98" r="16" fill="none" stroke="#FFFFFF" strokeOpacity="0.5" strokeWidth="1.5" />
        {/* Player (diff 2: orange vs blue jersey) */}
        <circle cx="50" cy="76" r="5" fill="#FDBA74" />
        <rect x="44" y="81" width="12" height="16" rx="2" fill={isV2 ? '#3B82F6' : '#F97316'} />
        <text x="50" y="92" textAnchor="middle" fill="#FFFFFF" fontSize="7" fontWeight="800">7</text>
        {/* Ball (diff 1: present in v1, missing in v2) */}
        {!isV2 && <circle cx="100" cy="96" r="6" fill="#FFFFFF" stroke="#111827" strokeWidth="1.5" />}
        {/* Goal right */}
        <rect x="166" y="74" width="24" height="28" fill="none" stroke="#FFFFFF" strokeWidth="2" />
        {/* Trophy (diff 5: appears in v2) */}
        {isV2 && (
          <g transform="translate(148, 82)">
            <path d="M0,0 L12,0 L10,10 L2,10 Z" fill="#EAB308" />
            <rect x="4" y="10" width="4" height="5" fill="#CA8A04" />
            <rect x="2" y="15" width="8" height="3" fill="#F59E0B" />
          </g>
        )}
      </svg>
    );
  }

  if (sceneId === 'garaje') {
    return (
      <svg viewBox="0 0 200 130" className="w-full h-full">
        <rect width="200" height="82" fill="#18181B" />
        <rect x="0" y="82" width="200" height="48" fill="#27272A" />
        {/* Wall clock (diff 3: only in v1) */}
        {!isV2 && (
          <g>
            <circle cx="100" cy="28" r="11" fill="#F8FAFC" stroke="#F59E0B" strokeWidth="2" />
            <line x1="100" y1="28" x2="100" y2="21" stroke="#111827" strokeWidth="1.8" />
            <line x1="100" y1="28" x2="106" y2="28" stroke="#111827" strokeWidth="1.5" />
          </g>
        )}
        {/* Tire shelf left (diff 4: 2 vs 3 wheels) */}
        <rect x="12" y="54" width="42" height="4" fill="#52525B" />
        <circle cx="20" cy="46" r="7" fill="#09090B" stroke="#A1A1AA" strokeWidth="2" />
        <circle cx="34" cy="46" r="7" fill="#09090B" stroke="#A1A1AA" strokeWidth="2" />
        {isV2 && <circle cx="48" cy="46" r="7" fill="#09090B" stroke="#A1A1AA" strokeWidth="2" />}
        {/* Toolbox right (diff 5: yellow vs green) */}
        <rect x="156" y="42" width="26" height="16" rx="2" fill={isV2 ? '#10B981' : '#EAB308'} />
        <rect x="164" y="38" width="10" height="4" fill="#A1A1AA" />
        {/* Car 1 left (diff 1: red vs orange) */}
        <rect x="26" y="82" width="60" height="18" rx="5" fill={isV2 ? '#F97316' : '#EF4444'} />
        <path d="M36,82 L46,70 L70,70 L78,82 Z" fill={isV2 ? '#FB923C' : '#F87171'} />
        <circle cx="40" cy="101" r="7" fill="#09090B" stroke="#E4E4E7" strokeWidth="2" />
        <circle cx="72" cy="101" r="7" fill="#09090B" stroke="#E4E4E7" strokeWidth="2" />
        {/* Car 2 right (diff 2: door number 7 vs 9) */}
        <rect x="114" y="82" width="62" height="18" rx="5" fill="#3B82F6" />
        <path d="M124,82 L134,70 L160,70 L168,82 Z" fill="#60A5FA" />
        <circle cx="128" cy="101" r="7" fill="#09090B" stroke="#E4E4E7" strokeWidth="2" />
        <circle cx="162" cy="101" r="7" fill="#09090B" stroke="#E4E4E7" strokeWidth="2" />
        <text x="145" y="95" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">
          {isV2 ? '9' : '7'}
        </text>
        {/* Racing cone center (diff 6: appears in v2) */}
        {isV2 && <polygon points="104,100 97,118 111,118" fill="#F97316" />}
      </svg>
    );
  }

  if (sceneId === 'aeropuerto') {
    return (
      <svg viewBox="0 0 200 130" className="w-full h-full">
        <rect width="200" height="78" fill="#1E293B" />
        <rect x="14" y="14" width="172" height="52" rx="4" fill="#38BDF8" fillOpacity="0.25" stroke="#64748B" strokeWidth="2" />
        {/* Sun vs Cloud (diff 5) */}
        {!isV2 ? (
          <circle cx="34" cy="30" r="9" fill="#FACC15" />
        ) : (
          <g fill="#E2E8F0">
            <circle cx="32" cy="32" r="7" />
            <circle cx="40" cy="32" r="6" />
          </g>
        )}
        {/* Gate board (diff 3) */}
        <rect x="74" y="18" width="44" height="16" rx="2" fill="#0F172A" stroke="#F59E0B" strokeWidth="1" />
        <text x="96" y="29" textAnchor="middle" fill="#FDE68A" fontSize="7.5" fontWeight="700">
          {isV2 ? 'PUERTA 12' : 'PUERTA 7'}
        </text>
        {/* Airplane (diff 1: white vs gold tail) */}
        <ellipse cx="132" cy="46" rx="22" ry="5.5" fill="#F8FAFC" />
        <polygon points="146,46 156,34 158,46" fill={isV2 ? '#EAB308' : '#F8FAFC'} />
        {/* Floor */}
        <rect x="0" y="78" width="200" height="52" fill="#334155" />
        {/* Suitcase (diff 2: red vs blue) */}
        <rect x="38" y="88" width="20" height="24" rx="3" fill={isV2 ? '#3B82F6' : '#EF4444'} />
        <rect x="44" y="82" width="8" height="6" fill="none" stroke="#CBD5E1" strokeWidth="1.5" />
        {/* People (diff 6: 1 vs 2) */}
        <circle cx="96" cy="86" r="5" fill="#FDBA74" />
        <rect x="91" y="92" width="10" height="18" rx="2" fill="#F97316" />
        {isV2 && (
          <g>
            <circle cx="112" cy="88" r="4.5" fill="#FDBA74" />
            <rect x="108" y="93" width="9" height="17" rx="2" fill="#EAB308" />
          </g>
        )}
        {/* Plant (diff 4: only in v1) */}
        {!isV2 && (
          <g>
            <rect x="160" y="96" width="14" height="14" fill="#92400E" />
            <circle cx="167" cy="88" r="10" fill="#22C55E" />
          </g>
        )}
      </svg>
    );
  }

  if (sceneId === 'supermercado') {
    return (
      <svg viewBox="0 0 200 130" className="w-full h-full">
        <rect width="200" height="86" fill="#1E293B" />
        <rect x="0" y="86" width="200" height="44" fill="#334155" />
        {/* Center Lamp (diff 6: only in v1) */}
        {!isV2 && (
          <g>
            <line x1="100" y1="0" x2="100" y2="16" stroke="#94A3B8" strokeWidth="2" />
            <ellipse cx="100" cy="18" rx="14" ry="5" fill="#FDE047" />
          </g>
        )}
        {/* Shelves */}
        <rect x="20" y="34" width="160" height="42" rx="3" fill="#0F172A" stroke="#475569" strokeWidth="1.5" />
        {/* Apples (diff 1: red vs green) */}
        {[34, 48, 62].map((cx) => (
          <circle key={cx} cx={cx} cy="52" r="6" fill={isV2 ? '#22C55E' : '#EF4444'} />
        ))}
        {/* Price tag (diff 2: 5€ vs 9€) */}
        <rect x="88" y="42" width="28" height="18" rx="3" fill="#F59E0B" />
        <text x="102" y="55" textAnchor="middle" fill="#000" fontSize="10" fontWeight="800">
          {isV2 ? '9€' : '5€'}
        </text>
        {/* Water bottles (diff 3: 3 vs 2) */}
        <rect x="136" y="42" width="8" height="20" rx="2" fill="#38BDF8" />
        <rect x="148" y="42" width="8" height="20" rx="2" fill="#38BDF8" />
        {!isV2 && <rect x="160" y="42" width="8" height="20" rx="2" fill="#38BDF8" />}
        {/* Shopping cart (diff 4: ball inside in v2) */}
        <rect x="52" y="90" width="34" height="20" fill="none" stroke="#CBD5E1" strokeWidth="2" />
        <circle cx="58" cy="115" r="4" fill="#94A3B8" />
        <circle cx="80" cy="115" r="4" fill="#94A3B8" />
        {isV2 && <circle cx="69" cy="99" r="7" fill="#FFFFFF" stroke="#000" strokeWidth="1.2" />}
        {/* Cash register right (diff 5: green vs orange screen) */}
        <rect x="142" y="88" width="32" height="22" rx="3" fill="#0F172A" stroke="#64748B" strokeWidth="1.5" />
        <rect x="148" y="92" width="20" height="10" fill={isV2 ? '#F97316' : '#10B981'} />
      </svg>
    );
  }

  if (sceneId === 'hotel') {
    return (
      <svg viewBox="0 0 200 130" className="w-full h-full">
        <rect width="200" height="84" fill="#18181B" />
        <rect x="0" y="84" width="200" height="46" fill="#27272A" />
        {/* Hotel stars (diff 1: 5 vs 4) */}
        <rect x="62" y="12" width="76" height="18" rx="3" fill="#09090B" stroke="#EAB308" strokeWidth="1.2" />
        <text x="100" y="25" textAnchor="middle" fill="#FACC15" fontSize="10" fontWeight="700">
          {isV2 ? '★★★★' : '★★★★★'}
        </text>
        {/* Wall painting (diff 5: gold circle in v2) */}
        <rect x="34" y="34" width="30" height="22" fill="#334155" stroke="#94A3B8" strokeWidth="1.5" />
        {isV2 && <circle cx="49" cy="45" r="6" fill="#F59E0B" />}
        {/* Sofa left (diff 2: gray vs orange) */}
        <rect x="20" y="76" width="48" height="22" rx="5" fill={isV2 ? '#F97316' : '#64748B'} />
        {/* Reception desk center (diff 3: gold key in v2) */}
        <rect x="82" y="72" width="44" height="26" rx="2" fill="#3F3F46" stroke="#A1A1AA" strokeWidth="1" />
        {isV2 && <circle cx="104" cy="68" r="4" fill="#FACC15" />}
        {/* Elevator right (diff 4: floor 7 vs 3) */}
        <rect x="146" y="42" width="34" height="48" fill="#334155" stroke="#94A3B8" strokeWidth="1.5" />
        <rect x="155" y="32" width="16" height="9" rx="2" fill="#0F172A" />
        <text x="163" y="39" textAnchor="middle" fill="#F97316" fontSize="7.5" fontWeight="800">
          {isV2 ? '3' : '7'}
        </text>
        {/* Carpet (diff 6: red vs blue) */}
        <rect x="110" y="102" width="62" height="16" rx="3" fill={isV2 ? '#2563EB' : '#DC2626'} />
      </svg>
    );
  }

  if (sceneId === 'ciudad') {
    return (
      <svg viewBox="0 0 200 130" className="w-full h-full">
        <rect width="200" height="90" fill="#0F172A" />
        <rect x="0" y="90" width="200" height="40" fill="#27272A" />
        <line x1="0" y1="108" x2="200" y2="108" stroke="#FDE047" strokeDasharray="8 6" strokeWidth="2" />
        {/* Building left (diff 1: window off in v2) */}
        <rect x="20" y="34" width="36" height="56" fill="#334155" />
        <rect x="28" y="44" width="8" height="8" fill="#FDE047" />
        <rect x="40" y="44" width="8" height="8" fill={isV2 ? '#1E293B' : '#FDE047'} />
        <rect x="28" y="60" width="8" height="8" fill="#FDE047" />
        {/* Center tower (diff 5: antenna only in v1) */}
        <rect x="88" y="28" width="34" height="62" fill="#1E293B" stroke="#475569" strokeWidth="1" />
        {!isV2 && <line x1="105" y1="28" x2="105" y2="10" stroke="#F97316" strokeWidth="2.2" />}
        {/* Helicopter sky right (diff 4: appears in v2) */}
        {isV2 && (
          <g transform="translate(154, 24)">
            <ellipse cx="10" cy="8" rx="10" ry="5" fill="#F97316" />
            <line x1="0" y1="1" x2="20" y2="1" stroke="#F8FAFC" strokeWidth="2" />
          </g>
        )}
        {/* Tree left (diff 6: only in v1) */}
        {!isV2 && (
          <g>
            <rect x="28" y="94" width="5" height="12" fill="#78350F" />
            <circle cx="30" cy="88" r="10" fill="#16A34A" />
          </g>
        )}
        {/* Car/Taxi (diff 2: yellow vs red) */}
        <rect x="74" y="94" width="36" height="14" rx="4" fill={isV2 ? '#EF4444' : '#EAB308'} />
        <circle cx="82" cy="109" r="4.5" fill="#09090B" />
        <circle cx="102" cy="109" r="4.5" fill="#09090B" />
        {/* Traffic light (diff 3: green vs red) */}
        <rect x="144" y="68" width="10" height="22" rx="2" fill="#09090B" />
        <circle cx="149" cy="74" r="3" fill={isV2 ? '#EF4444' : '#3F3F46'} />
        <circle cx="149" cy="84" r="3" fill={isV2 ? '#3F3F46' : '#22C55E'} />
      </svg>
    );
  }

  // habitacion
  return (
    <svg viewBox="0 0 200 130" className="w-full h-full">
      <rect width="200" height="86" fill="#18181B" />
      <rect x="0" y="86" width="200" height="44" fill="#27272A" />
      {/* CR7 Poster (diff 1: 7 vs 10) */}
      <rect x="34" y="24" width="32" height="36" rx="2" fill="#09090B" stroke="#F97316" strokeWidth="1.5" />
      <text x="50" y="48" textAnchor="middle" fill="#F97316" fontSize="16" fontWeight="800">
        {isV2 ? '10' : '7'}
      </text>
      {/* Window center (diff 6: day vs night) */}
      <rect x="82" y="22" width="36" height="30" fill={isV2 ? '#0F172A' : '#38BDF8'} stroke="#94A3B8" strokeWidth="2" />
      {isV2 ? (
        <g fill="#FDE047">
          <circle cx="92" cy="32" r="2" />
          <circle cx="108" cy="36" r="2.5" />
        </g>
      ) : (
        <circle cx="108" cy="32" r="5" fill="#FACC15" />
      )}
      {/* Shelf right (diff 5: gold headphones in v2) */}
      <rect x="134" y="34" width="40" height="4" fill="#52525B" />
      {isV2 && (
        <g stroke="#EAB308" strokeWidth="2.5" fill="none">
          <path d="M146,32 A8,8 0 0,1 162,32" />
          <circle cx="146" cy="32" r="3" fill="#EAB308" />
          <circle cx="162" cy="32" r="3" fill="#EAB308" />
        </g>
      )}
      {/* Bed left (diff 3: gray vs green blanket) */}
      <rect x="18" y="82" width="58" height="24" rx="4" fill={isV2 ? '#10B981' : '#64748B'} />
      <rect x="22" y="76" width="16" height="8" rx="2" fill="#E2E8F0" />
      {/* Desk + Monitor right (diff 2: blue vs orange screen) */}
      <rect x="124" y="78" width="52" height="6" fill="#52525B" />
      <rect x="132" y="54" width="34" height="22" rx="2" fill={isV2 ? '#F97316' : '#3B82F6'} stroke="#E4E4E7" strokeWidth="1.5" />
      {/* Ball on floor (diff 4: only in v1) */}
      {!isV2 && <circle cx="102" cy="106" r="8" fill="#FFFFFF" stroke="#000" strokeWidth="1.5" />}
    </svg>
  );
};

export const GameEncuentraDiferencias: React.FC<GameComponentProps> = ({
  state,
  onAwardPoints,
  onSwapRoles,
  onFinishRound,
  onOpenRules,
}) => {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [foundIds, setFoundIds] = useState<string[]>([]);
  const [showAnswer, setShowAnswer] = useState(false);
  const [showTranslation, setShowTranslation] = useState(false);
  const [hintStep, setHintStep] = useState(0);
  const [lastFound, setLastFound] = useState<{ descEs: string; descHy: string } | null>(null);

  const scene = DIFF_SCENES[sceneIdx % DIFF_SCENES.length];

  const selectScene = (i: number) => {
    setSceneIdx(i);
    setFoundIds([]);
    setShowAnswer(false);
    setHintStep(0);
    setLastFound(null);
  };

  const handleFind = (diffId: string, descEs: string, descHy: string) => {
    if (foundIds.includes(diffId)) return;
    soundEngine.playCorrect();
    const next = [...foundIds, diffId];
    setFoundIds(next);
    setLastFound({ descEs, descHy });
    onAwardPoints(
      state.mode === 'equipo' ? 'equipo' : state.activeTurn,
      15,
      '¡Diferencia encontrada!',
      'Տարբերությունը գտնված է։'
    );
    soundEngine.speakSpanish(descEs);
    if (next.length === scene.differences.length) {
      soundEngine.playGoal();
    }
  };

  const nextUnfound = scene.differences.find((d) => !foundIds.includes(d.id));

  return (
    <div className="space-y-5">
      {/* 7 Scene Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-2 bg-[#14161D] border border-white/10 rounded-xl p-3">
        <div className="flex flex-wrap gap-1.5">
          {DIFF_SCENES.map((sc, i) => (
            <button
              key={sc.id}
              type="button"
              onClick={() => {
                soundEngine.playClick();
                selectScene(i);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                i === sceneIdx ? 'bg-orange-500 text-black' : 'bg-[#1D202C] text-zinc-300 hover:bg-[#272B3B]'
              }`}
            >
              {sc.titleEs}
            </button>
          ))}
        </div>
        <span className="font-mono text-xs font-bold text-amber-300 tabular-nums">
          Encontradas: {foundIds.length} / {scene.differences.length}
        </span>
      </div>

      <div className="bg-[#14161D] border border-white/10 rounded-2xl p-5 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xl font-bold text-white">
            <EsText text={scene.titleEs} hy={scene.titleHy} /> ·{' '}
            <span className="text-amber-300 text-base font-medium">Haz clic en las 6 diferencias en la Imagen 2</span>
          </h2>
          {foundIds.length === scene.differences.length && (
            <button
              type="button"
              onClick={() => onFinishRound(40, 0)}
              className="px-4 py-2 rounded-lg bg-amber-400 text-black font-bold text-xs cursor-pointer"
            >
              ¡Completado! Ir a Hablamos Juntos
            </button>
          )}
        </div>

        {/* Dual Images */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-zinc-400">Imagen 1 (Original)</p>
            <div className="relative rounded-xl overflow-hidden border border-white/15 bg-[#0D0F14] aspect-[200/130]">
              <SceneSvgArtwork sceneId={scene.id} variant={1} />
            </div>
          </div>

          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-orange-400">Imagen 2 (¡Haz clic en las diferencias!)</p>
            <div className="relative rounded-xl overflow-hidden border-2 border-orange-500/40 bg-[#0D0F14] aspect-[200/130]">
              <SceneSvgArtwork sceneId={scene.id} variant={2} />
              {/* Clickable Hotspots */}
              {scene.differences.map((d) => {
                const isFound = foundIds.includes(d.id);
                const isHinted = hintStep > 0 && nextUnfound?.id === d.id;
                return (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => handleFind(d.id, d.descEs, d.descHy)}
                    style={{ left: `${d.x}%`, top: `${d.y}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full transition-all cursor-pointer flex items-center justify-center ${
                      isFound
                        ? 'border-2 border-emerald-400 bg-emerald-400/20 text-emerald-300'
                        : showAnswer || isHinted
                        ? 'border-2 border-dashed border-amber-400 bg-amber-400/15'
                        : 'bg-transparent hover:bg-white/10'
                    }`}
                    title={isFound ? d.labelEs : 'Haz clic si ves una diferencia aquí'}
                  >
                    {isFound && <CheckCircle2 className="w-5 h-5" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {lastFound && (
          <div className="p-4 rounded-xl bg-emerald-500/15 border border-emerald-500/35 space-y-1">
            <p className="text-xs font-bold text-emerald-300">¡Describe esta diferencia en voz alta!</p>
            <p className="text-base font-bold text-white">
              <EsText text={lastFound.descEs} hy={lastFound.descHy} />
            </p>
            <p className="text-xs text-amber-200">{lastFound.descHy}</p>
          </div>
        )}

        {/* Useful Phrases */}
        <div className="flex flex-wrap gap-2">
          {DIFF_USEFUL_PHRASES.map((p) => (
            <button
              key={p.es}
              type="button"
              onClick={() => soundEngine.speakSpanish(p.es)}
              className="px-3 py-1.5 rounded-lg bg-[#1A1D28] hover:bg-orange-500/15 border border-white/10 text-xs text-zinc-200 cursor-pointer"
            >
              <EsText text={p.es} hy={p.hy} />
            </button>
          ))}
        </div>

        {showAnswer && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {scene.differences.map((d, idx) => (
              <div key={d.id} className="p-3 rounded-lg bg-[#1A1D28] border border-white/10 text-xs">
                <strong className="text-amber-300">{idx + 1}. {d.labelEs}:</strong>{' '}
                <EsText text={d.descEs} hy={d.descHy} className="text-zinc-200" />
              </div>
            ))}
          </div>
        )}

        <ProgressiveSupportBox
          hintStep={hintStep}
          hintEs={nextUnfound ? `Busca cerca de: ${nextUnfound.labelEs}` : '¡Ya encontraste todas!'}
          hintHy={nextUnfound ? `Փնտրիր այստեղ՝ ${nextUnfound.labelHy}` : 'Արդեն բոլորը գտել ես։'}
          answerEs={nextUnfound ? nextUnfound.descEs : 'Todas encontradas'}
          answerHy={nextUnfound ? nextUnfound.descHy : 'Բոլորը գտնված են'}
          showTranslation={showTranslation}
        />

        <GameControlBar
          onShowAnswer={() => {
            soundEngine.playClick();
            setShowAnswer((v) => !v);
          }}
          answerVisible={showAnswer}
          onHint={() => {
            soundEngine.playHint();
            setHintStep((s) => Math.min(3, s + 1));
          }}
          hintStep={hintStep}
          onTranslate={() => {
            soundEngine.playClick();
            setShowTranslation((v) => !v);
          }}
          translationVisible={showTranslation}
          onListen={() =>
            soundEngine.speakSpanish(lastFound ? lastFound.descEs : `Encuentra seis diferencias en ${scene.titleEs}`)
          }
          onHowToPlay={onOpenRules}
          onNext={() => {
            soundEngine.playClick();
            selectScene((sceneIdx + 1) % DIFF_SCENES.length);
          }}
          onSwapRoles={onSwapRoles}
        />
      </div>
    </div>
  );
};

// ================= GAME 16: TRES PISTAS (105 RIDDLES) =================
export const GameTresPistas: React.FC<GameComponentProps> = ({
  state,
  onAwardPoints,
  onSwapRoles,
  onFinishRound,
  onOpenRules,
}) => {
  const [idx, setIdx] = useState(0);
  const [revealed, setRevealed] = useState<1 | 2 | 3>(1);
  const [showAnswer, setShowAnswer] = useState(false);
  const [showTranslation, setShowTranslation] = useState(false);
  const [hintStep, setHintStep] = useState(0);

  const riddle = THREE_CLUES_RIDDLES[idx % THREE_CLUES_RIDDLES.length];
  const currentPoints = revealed === 1 ? 30 : revealed === 2 ? 20 : 10;

  const goNext = (random = false) => {
    setIdx(random ? Math.floor(Math.random() * THREE_CLUES_RIDDLES.length) : (idx + 1) % THREE_CLUES_RIDDLES.length);
    setRevealed(1);
    setShowAnswer(false);
    setHintStep(0);
  };

  return (
    <div className="bg-[#14161D] border border-white/10 rounded-2xl p-6 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold text-amber-400">
            Acertijo #{riddle.id} de {THREE_CLUES_RIDDLES.length} · Premio actual: +{currentPoints} puntos
          </p>
          <h2 className="text-2xl font-bold text-white mt-0.5">
            <EsText text="Adivina la palabra con tres pistas" hy="Գուշակիր բառը երեք հուշումով" />
          </h2>
        </div>
        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            goNext(true);
          }}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#1D202C] hover:bg-[#272B3B] text-xs font-semibold text-amber-200 cursor-pointer"
        >
          <Shuffle className="w-3.5 h-3.5" /> Acertijo aleatorio
        </button>
      </div>

      {/* 3 Progressive Clue Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[0, 1, 2].map((cIdx) => {
          const isOpen = cIdx < revealed || showAnswer;
          const ptsTag = cIdx === 0 ? '30 pts' : cIdx === 1 ? '20 pts' : '10 pts';
          return (
            <div
              key={cIdx}
              className={`p-5 rounded-xl border transition-all ${
                isOpen
                  ? 'bg-[#1A1D28] border-orange-500/40'
                  : 'bg-[#11131A] border-white/5 flex flex-col items-center justify-center text-center'
              }`}
            >
              {isOpen ? (
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-orange-400">Pista {cIdx + 1}</span>
                    <span className="font-mono text-zinc-400">{ptsTag}</span>
                  </div>
                  <p className="text-lg font-bold text-white leading-snug">
                    <EsText text={riddle.cluesEs[cIdx]} hy={riddle.cluesHy[cIdx]} />
                  </p>
                  {showTranslation && (
                    <p className="text-xs text-amber-300">{riddle.cluesHy[cIdx]}</p>
                  )}
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playHint();
                    setRevealed((cIdx + 1) as 1 | 2 | 3);
                  }}
                  className="w-full py-4 text-center space-y-1 cursor-pointer"
                >
                  <p className="text-sm font-bold text-amber-300">Abrir Pista {cIdx + 1}</p>
                  <p className="text-xs text-zinc-500">Valor: {ptsTag}</p>
                </button>
              )}
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => {
            soundEngine.playGoal();
            setShowAnswer(true);
            setRevealed(3);
            onAwardPoints(
              state.mode === 'equipo' ? 'equipo' : state.activeTurn,
              currentPoints,
              `¡Acertaste con ${revealed} pista(s): ${riddle.answerEs}!`,
              `Գուշակեցիր ${revealed} հուշումով՝ ${riddle.answerHy}`
            );
            soundEngine.speakSpanish(`¡Excelente! ${riddle.answerEs}`);
          }}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-sm font-bold text-emerald-200 cursor-pointer"
        >
          <Sparkles className="w-4 h-4" />
          <span>¡Adivinado! (+{currentPoints} pts)</span>
        </button>

        <button
          type="button"
          onClick={() => onFinishRound(currentPoints, 0)}
          className="px-4 py-3 rounded-xl bg-[#1D202C] hover:bg-[#272B3B] border border-white/10 text-sm font-semibold text-amber-200 cursor-pointer"
        >
          Hablamos juntos
        </button>
      </div>

      {showAnswer && (
        <div className="p-4 rounded-xl bg-[#1B1F2B] border border-emerald-500/40 flex items-center justify-between">
          <div>
            <p className="text-xs text-emerald-400 font-semibold">Palabra correcta:</p>
            <p className="text-2xl font-extrabold text-white">
              <EsText text={riddle.answerEs} hy={riddle.answerHy} />
            </p>
            <p className="text-sm text-amber-200">{riddle.answerHy}</p>
          </div>
          <button
            type="button"
            onClick={() => soundEngine.speakSpanish(riddle.answerEs)}
            className="p-2.5 rounded-lg bg-emerald-500/20 text-emerald-300 cursor-pointer"
          >
            <Volume2 className="w-5 h-5" />
          </button>
        </div>
      )}

      <ProgressiveSupportBox
        hintStep={hintStep}
        hintEs={riddle.cluesEs[2]}
        hintHy={riddle.cluesHy[2]}
        choicesEs={[riddle.answerEs, riddle.distractorEs]}
        answerEs={riddle.answerEs}
        answerHy={riddle.answerHy}
        showTranslation={showTranslation}
      />

      <GameControlBar
        onShowAnswer={() => {
          soundEngine.playClick();
          setShowAnswer((v) => !v);
        }}
        answerVisible={showAnswer}
        onHint={() => {
          soundEngine.playHint();
          setRevealed((r) => (r < 3 ? ((r + 1) as 1 | 2 | 3) : 3));
          setHintStep((s) => Math.min(3, s + 1));
        }}
        hintStep={hintStep}
        onTranslate={() => {
          soundEngine.playClick();
          setShowTranslation((v) => !v);
        }}
        translationVisible={showTranslation}
        onListen={() => soundEngine.speakSpanish(riddle.cluesEs.slice(0, revealed).join(' '))}
        onHowToPlay={onOpenRules}
        onNext={() => {
          soundEngine.playClick();
          goNext(false);
        }}
        onSwapRoles={onSwapRoles}
      />
    </div>
  );
};

// ================= GAME 17: EL REY DE LA GRAMÁTICA =================
export const GameReyGramatica: React.FC<GameComponentProps> = ({
  state,
  onAwardPoints,
  onSwapRoles,
  onFinishRound,
  onOpenRules,
}) => {
  const [topicId, setTopicId] = useState('todos');
  const pool = useMemo(
    () => (topicId === 'todos' ? GRAMMAR_ITEMS : GRAMMAR_ITEMS.filter((g) => g.topicId === topicId)),
    [topicId]
  );
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [showTranslation, setShowTranslation] = useState(false);
  const [hintStep, setHintStep] = useState(0);

  const item = pool[idx % pool.length];

  const handleChoose = (opt: string) => {
    setPicked(opt);
    if (opt === item.correct) {
      soundEngine.playCorrect();
      setShowAnswer(true);
      onAwardPoints(
        state.mode === 'equipo' ? 'equipo' : state.activeTurn,
        20,
        `¡Gramática perfecta (${item.topicEs})!`,
        `Քերականություն՝ ճիշտ պատասխան (${item.topicHy})`
      );
      soundEngine.speakSpanish(item.sentenceEs.replace('___', item.correct));
    } else {
      soundEngine.playGentleTryAgain();
      setHintStep((s) => Math.min(3, Math.max(1, s + 1)));
    }
  };

  const goNext = () => {
    setIdx((i) => (i + 1) % pool.length);
    setPicked(null);
    setShowAnswer(false);
    setHintStep(0);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-1.5 bg-[#14161D] border border-white/10 rounded-xl p-3">
        {GRAMMAR_TOPICS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setTopicId(t.id);
              setIdx(0);
              setPicked(null);
              setShowAnswer(false);
              setHintStep(0);
            }}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
              topicId === t.id ? 'bg-orange-500 text-black' : 'bg-[#1D202C] text-zinc-300 hover:bg-[#272B3B]'
            }`}
          >
            {t.es}
          </button>
        ))}
      </div>

      <div className="bg-[#14161D] border border-white/10 rounded-2xl p-6 space-y-6">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-amber-400">
            Tema: {item.topicEs} · {item.topicHy}
          </span>
          <span className="font-mono text-xs text-zinc-400">
            #{(idx % pool.length) + 1} / {pool.length}
          </span>
        </div>

        <div className="p-6 rounded-xl bg-[#1A1D28] border border-white/10 text-center space-y-2">
          <p className="text-2xl sm:text-3xl font-bold text-white">
            <EsText
              text={showAnswer ? item.sentenceEs.replace('___', item.correct) : item.sentenceEs}
              hy={item.sentenceHy}
            />
          </p>
          {showTranslation && <p className="text-base text-amber-300">{item.sentenceHy}</p>}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {item.options.map((opt) => {
            const isPicked = picked === opt;
            const isCorrect = opt === item.correct;
            return (
              <button
                key={opt}
                type="button"
                onClick={() => handleChoose(opt)}
                className={`py-4 px-4 rounded-xl border-2 text-lg font-extrabold cursor-pointer transition-all ${
                  isPicked
                    ? isCorrect
                      ? 'bg-emerald-500/25 border-emerald-400 text-emerald-200'
                      : 'bg-amber-500/20 border-amber-400 text-amber-200'
                    : 'bg-[#1A1D28] hover:bg-orange-500/15 border-white/10 hover:border-orange-500/50 text-white'
                }`}
              >
                {opt}
              </button>
            );
          })}
        </div>

        {picked && picked !== item.correct && (
          <div className="p-4 rounded-xl bg-amber-500/15 border border-amber-500/35 space-y-1">
            <p className="text-sm font-bold text-amber-200">
              ¡Buen intento! Un truco fácil para recordarlo:
            </p>
            <p className="text-sm text-white">
              <EsText text={item.explainEs} hy={item.explainHy} />
            </p>
            <p className="text-xs text-amber-200">{item.explainHy}</p>
          </div>
        )}

        {showAnswer && (
          <div className="p-4 rounded-xl bg-emerald-500/15 border border-emerald-500/40 space-y-1">
            <p className="text-sm font-bold text-emerald-300">
              {randomEncouragement().es} — {item.sentenceEs.replace('___', item.correct)}
            </p>
            <p className="text-sm text-white">
              <EsText text={item.explainEs} hy={item.explainHy} />
            </p>
            <p className="text-xs text-zinc-200">{item.explainHy}</p>
          </div>
        )}

        <ProgressiveSupportBox
          hintStep={hintStep}
          hintEs={item.hintEs}
          hintHy={item.hintHy}
          choicesEs={[item.correct, item.options.find((o) => o !== item.correct) || item.options[0]]}
          answerEs={`${item.correct} (${item.sentenceEs.replace('___', item.correct)})`}
          answerHy={item.sentenceHy}
          showTranslation={showTranslation}
        />

        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => onFinishRound(20, 0)}
            className="text-xs font-semibold text-amber-300 hover:text-amber-200 cursor-pointer"
          >
            Pasar a Hablamos Juntos →
          </button>
        </div>

        <GameControlBar
          onShowAnswer={() => {
            soundEngine.playClick();
            setShowAnswer((v) => !v);
          }}
          answerVisible={showAnswer}
          onHint={() => {
            soundEngine.playHint();
            setHintStep((s) => Math.min(3, s + 1));
          }}
          hintStep={hintStep}
          onTranslate={() => {
            soundEngine.playClick();
            setShowTranslation((v) => !v);
          }}
          translationVisible={showTranslation}
          onListen={() => soundEngine.speakSpanish(item.sentenceEs.replace('___', showAnswer ? item.correct : '...'))}
          onHowToPlay={onOpenRules}
          onNext={() => {
            soundEngine.playClick();
            goNext();
          }}
          onSwapRoles={onSwapRoles}
        />
      </div>
    </div>
  );
};

// ================= GAME 18: ESCAPE ROOM (5 ROOMS × 5 LOCKS) =================
export const GameEscapeRoom: React.FC<GameComponentProps> = ({
  onAwardPoints,
  onSwapRoles,
  onFinishRound,
  onOpenRules,
}) => {
  const [roomIdx, setRoomIdx] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);
  const [codeInput, setCodeInput] = useState('');
  const [escaped, setEscaped] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);
  const [showTranslation, setShowTranslation] = useState(false);
  const [hintStep, setHintStep] = useState(0);
  const [msg, setMsg] = useState<{ ok: boolean; es: string; hy: string } | null>(null);

  const room = ESCAPE_ROOMS[roomIdx % ESCAPE_ROOMS.length];
  const puzzle = room.puzzles[stepIdx];

  const selectRoom = (rIdx: number) => {
    setRoomIdx(rIdx);
    setStepIdx(0);
    setCodeInput('');
    setEscaped(false);
    setShowAnswer(false);
    setHintStep(0);
    setMsg(null);
  };

  const checkAnswer = (val: string) => {
    const clean = val.trim().toLowerCase();
    if (!clean) return;
    if (clean === puzzle.answer.toLowerCase()) {
      soundEngine.playCorrect();
      onAwardPoints('equipo', 20, `¡Candado ${stepIdx + 1} abierto!`, `Կողպեք ${stepIdx + 1}-ը բացվեց։`);
      setCodeInput('');
      setShowAnswer(false);
      setHintStep(0);

      if (stepIdx + 1 >= room.puzzles.length) {
        setEscaped(true);
        soundEngine.playGoal();
        onAwardPoints('equipo', 40, `¡Escapasteis de ${room.titleEs}!`, `Փախուստը հաջողվեց՝ ${room.titleHy}`);
        soundEngine.speakSpanish(`¡Felicidades! ¡Habéis escapado de ${room.titleEs}!`);
      } else {
        setMsg({ ok: true, es: '¡Candado abierto! Pasáis al siguiente nivel.', hy: 'Կողպեքը բացվեց։ Անցնում եք հաջորդ փուլ։' });
        setStepIdx((s) => s + 1);
      }
    } else {
      soundEngine.playGentleTryAgain();
      setHintStep((s) => Math.min(3, Math.max(1, s + 1)));
      setMsg({ ok: false, es: 'Ese código no abre la puerta. ¡Mira la pista!', hy: 'Այդ կոդը չի բացում դուռը։ Նայիր հուշմանը։' });
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-1.5 bg-[#14161D] border border-white/10 rounded-xl p-3">
        {ESCAPE_ROOMS.map((r, i) => (
          <button
            key={r.id}
            type="button"
            onClick={() => {
              soundEngine.playClick();
              selectRoom(i);
            }}
            className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold cursor-pointer ${
              i === roomIdx ? 'bg-orange-500 text-black' : 'bg-[#1D202C] text-zinc-300 hover:bg-[#272B3B]'
            }`}
          >
            {r.titleEs}
          </button>
        ))}
      </div>

      <div className="bg-[#14161D] border border-white/10 rounded-2xl p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-amber-400">
              <KeyRound className="w-3.5 h-3.5 inline mr-1" />
              Misión en equipo · {room.titleHy}
            </p>
            <h2 className="text-2xl font-bold text-white">
              <EsText text={room.titleEs} hy={room.titleHy} />
            </h2>
          </div>

          {/* 5 Lock Progress */}
          <div className="flex items-center gap-2">
            {room.puzzles.map((p, i) => {
              const unlocked = escaped || i < stepIdx;
              const current = !escaped && i === stepIdx;
              return (
                <div
                  key={p.id}
                  className={`w-9 h-9 rounded-lg flex items-center justify-center border ${
                    unlocked
                      ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300'
                      : current
                      ? 'bg-orange-500/20 border-orange-400 text-orange-300'
                      : 'bg-[#1A1D28] border-white/10 text-zinc-500'
                  }`}
                >
                  {unlocked ? <Unlock className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
                </div>
              );
            })}
          </div>
        </div>

        <p className="text-sm text-zinc-300">
          <EsText text={room.introEs} hy={room.introHy} />
        </p>

        {escaped ? (
          <div className="p-8 rounded-2xl bg-emerald-500/15 border border-emerald-500/40 text-center space-y-4">
            <Trophy className="w-12 h-12 text-amber-400 mx-auto" />
            <h3 className="text-3xl font-display font-extrabold text-white">
              ¡ESCAPASTEIS DE {room.titleEs.toUpperCase()}!
            </h3>
            <p className="text-sm text-amber-200">
              Հրաշալի թիմային աշխատանք։ Դուք բացեցիք բոլոր 5 կողպեքները։
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => selectRoom((roomIdx + 1) % ESCAPE_ROOMS.length)}
                className="px-5 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-400 text-black font-bold text-sm cursor-pointer"
              >
                Siguiente habitación
              </button>
              <button
                type="button"
                onClick={() => onFinishRound(40, 40)}
                className="px-5 py-2.5 rounded-xl bg-amber-400 text-black font-bold text-sm cursor-pointer"
              >
                Ir a Hablamos Juntos
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="p-5 rounded-xl bg-[#1A1D28] border border-orange-500/30 space-y-2">
              <p className="text-xs font-bold text-orange-400">
                {puzzle.lockTitleEs} · {puzzle.lockTitleHy}
              </p>
              <p className="text-xl font-bold text-white leading-snug">
                <EsText text={puzzle.promptEs} hy={puzzle.promptHy} />
              </p>
              {showTranslation && <p className="text-sm text-amber-300">{puzzle.promptHy}</p>}
            </div>

            {puzzle.optionsEs ? (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {puzzle.optionsEs.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => checkAnswer(opt)}
                    className="py-4 px-4 rounded-xl bg-[#1D202C] hover:bg-orange-500/20 border border-white/10 hover:border-orange-500/50 text-base font-bold text-white cursor-pointer transition-colors"
                  >
                    <EsText text={opt} wordLevel={false} />
                  </button>
                ))}
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  checkAnswer(codeInput);
                }}
                className="flex flex-wrap gap-3"
              >
                <input
                  type="text"
                  value={codeInput}
                  onChange={(e) => setCodeInput(e.target.value)}
                  placeholder="Introduce el código numérico..."
                  className="flex-1 min-w-[200px] px-4 py-3 rounded-xl bg-[#0D0F14] border border-white/15 text-lg font-mono text-white focus:outline-none focus:border-orange-500"
                />
                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-orange-500 hover:bg-orange-400 text-black font-bold text-sm cursor-pointer"
                >
                  Abrir candado
                </button>
              </form>
            )}

            {msg && (
              <div
                className={`p-3.5 rounded-xl border text-sm font-semibold ${
                  msg.ok
                    ? 'bg-emerald-500/15 border-emerald-500/35 text-emerald-200'
                    : 'bg-amber-500/15 border-amber-500/35 text-amber-200'
                }`}
              >
                <EsText text={msg.es} hy={msg.hy} />
              </div>
            )}

            {showAnswer && (
              <div className="p-4 rounded-xl bg-[#1B1F2B] border border-emerald-500/35">
                <p className="text-xs text-emerald-400 font-semibold">Clave del candado:</p>
                <p className="text-lg font-bold text-white">
                  {puzzle.displayAnswerEs} · {puzzle.displayAnswerHy}
                </p>
              </div>
            )}

            <ProgressiveSupportBox
              hintStep={hintStep}
              hintEs={puzzle.hintEs}
              hintHy={puzzle.hintHy}
              choicesEs={puzzle.optionsEs ? puzzle.optionsEs.slice(0, 2) : [puzzle.displayAnswerEs, '00']}
              answerEs={puzzle.displayAnswerEs}
              answerHy={puzzle.displayAnswerHy}
              showTranslation={showTranslation}
            />
          </>
        )}

        <GameControlBar
          onShowAnswer={() => {
            soundEngine.playClick();
            setShowAnswer((v) => !v);
          }}
          answerVisible={showAnswer}
          onHint={() => {
            soundEngine.playHint();
            setHintStep((s) => Math.min(3, s + 1));
          }}
          hintStep={hintStep}
          onTranslate={() => {
            soundEngine.playClick();
            setShowTranslation((v) => !v);
          }}
          translationVisible={showTranslation}
          onListen={() => soundEngine.speakSpanish(puzzle.promptEs)}
          onHowToPlay={onOpenRules}
          onNext={() => {
            soundEngine.playClick();
            selectRoom((roomIdx + 1) % ESCAPE_ROOMS.length);
          }}
          onSwapRoles={onSwapRoles}
        />
      </div>
    </div>
  );
};

// ================= GAME 19: ¿QUÉ PREFIERES? =================
export const GameQuePrefieres: React.FC<GameComponentProps> = ({
  onAwardPoints,
  onSwapRoles,
  onFinishRound,
  onOpenRules,
}) => {
  const [idx, setIdx] = useState(0);
  const [chosen, setChosen] = useState<'A' | 'B' | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [showTranslation, setShowTranslation] = useState(false);
  const [hintStep, setHintStep] = useState(0);

  const item = PREFIERES_DATA[idx % PREFIERES_DATA.length];

  const nextDilemma = () => {
    setIdx((i) => (i + 1) % PREFIERES_DATA.length);
    setChosen(null);
    setShowAnswer(false);
    setHintStep(0);
  };

  return (
    <div className="bg-[#14161D] border border-white/10 rounded-2xl p-6 space-y-6">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-amber-400">
          Debate #{(idx % PREFIERES_DATA.length) + 1} / {PREFIERES_DATA.length} · No hay respuestas incorrectas
        </span>
      </div>

      <div className="text-center space-y-2">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
          <EsText text={item.questionEs} hy={item.questionHy} />
        </h2>
        {showTranslation && <p className="text-base text-amber-300">{item.questionHy}</p>}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            setChosen('A');
            soundEngine.speakSpanish(`Prefiero ${item.optionAEs} porque...`);
          }}
          className={`p-6 rounded-2xl border-2 text-center space-y-1.5 transition-all cursor-pointer ${
            chosen === 'A'
              ? 'bg-orange-500/25 border-orange-400 text-white'
              : 'bg-[#1A1D28] hover:bg-orange-500/10 border-white/10 hover:border-orange-500/40 text-white'
          }`}
        >
          <span className="text-xs font-bold text-orange-400">OPCIÓN A</span>
          <p className="text-2xl font-extrabold">
            <EsText text={item.optionAEs} hy={item.optionAHy} wordLevel={false} />
          </p>
          {showTranslation && <p className="text-xs text-amber-200">{item.optionAHy}</p>}
        </button>

        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            setChosen('B');
            soundEngine.speakSpanish(`Prefiero ${item.optionBEs} porque...`);
          }}
          className={`p-6 rounded-2xl border-2 text-center space-y-1.5 transition-all cursor-pointer ${
            chosen === 'B'
              ? 'bg-amber-500/25 border-amber-400 text-white'
              : 'bg-[#1A1D28] hover:bg-amber-500/10 border-white/10 hover:border-amber-500/40 text-white'
          }`}
        >
          <span className="text-xs font-bold text-amber-400">OPCIÓN B</span>
          <p className="text-2xl font-extrabold">
            <EsText text={item.optionBEs} hy={item.optionBHy} wordLevel={false} />
          </p>
          {showTranslation && <p className="text-xs text-amber-200">{item.optionBHy}</p>}
        </button>
      </div>

      {/* Ready-to-speak frames */}
      <div className="p-4 rounded-xl bg-[#1A1D28] border border-white/10 space-y-2.5">
        <p className="text-xs font-semibold text-zinc-400">Estructuras para explicar tu elección:</p>
        <div className="flex flex-wrap gap-2">
          {PREFIERES_FRAMES.map((fr) => (
            <button
              key={fr.es}
              type="button"
              onClick={() => soundEngine.speakSpanish(fr.es)}
              className="px-3 py-1.5 rounded-lg bg-[#242838] hover:bg-orange-500/20 text-sm font-medium text-amber-200 cursor-pointer"
            >
              <EsText text={fr.es} hy={fr.hy} />
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={() => {
            soundEngine.playCorrect();
            onAwardPoints('raz', 20, '¡Gran opinión en español de RAZ 7!', 'Ռազ 7-ի հիանալի կարծիքը իսպաներենով');
          }}
          className="px-5 py-3 rounded-xl bg-orange-500 hover:bg-orange-400 text-black font-bold text-sm cursor-pointer"
        >
          ¡RAZ 7 explicó su opinión! (+20)
        </button>
        <button
          type="button"
          onClick={() => {
            soundEngine.playCorrect();
            onAwardPoints('profesora', 20, '¡Profesora compartió su elección!', 'Ուսուցչուհին կիսվեց իր կարծիքով');
          }}
          className="px-5 py-3 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-200 font-bold text-sm cursor-pointer"
        >
          ¡Profesora explicó su opinión! (+20)
        </button>
        <button
          type="button"
          onClick={() => onFinishRound(20, 20)}
          className="px-4 py-3 rounded-xl bg-[#1D202C] border border-white/10 text-sm font-semibold text-zinc-200 cursor-pointer"
        >
          Hablamos juntos
        </button>
      </div>

      {showAnswer && (
        <div className="p-4 rounded-xl bg-emerald-500/15 border border-emerald-500/35 space-y-1">
          <p className="text-xs font-bold text-emerald-300">Ejemplo de respuesta completa:</p>
          <p className="text-base font-bold text-white">
            <EsText text={item.sampleEs} hy={item.sampleHy} />
          </p>
          <p className="text-xs text-zinc-200">{item.sampleHy}</p>
        </div>
      )}

      <ProgressiveSupportBox
        hintStep={hintStep}
        hintEs={`Empieza diciendo: «Prefiero ${chosen === 'B' ? item.optionBEs : item.optionAEs} porque...»`}
        hintHy="Սկսիր այսպես՝ «Նախընտրում եմ ..., որովհետև...»"
        choicesEs={[`Prefiero ${item.optionAEs}`, `Prefiero ${item.optionBEs}`]}
        answerEs={item.sampleEs}
        answerHy={item.sampleHy}
        showTranslation={showTranslation}
      />

      <GameControlBar
        onShowAnswer={() => {
          soundEngine.playClick();
          setShowAnswer((v) => !v);
        }}
        answerVisible={showAnswer}
        onHint={() => {
          soundEngine.playHint();
          setHintStep((s) => Math.min(3, s + 1));
        }}
        hintStep={hintStep}
        onTranslate={() => {
          soundEngine.playClick();
          setShowTranslation((v) => !v);
        }}
        translationVisible={showTranslation}
        onListen={() => soundEngine.speakSpanish(item.questionEs)}
        onHowToPlay={onOpenRules}
        onNext={() => {
          soundEngine.playClick();
          nextDilemma();
        }}
        onSwapRoles={onSwapRoles}
      />
    </div>
  );
};

// ================= GAME 20: LA GRAN FINAL (MIXED CHAMPIONSHIP + TROPHY CEREMONY) =================
interface FinalRoundItem {
  categoryEs: string;
  categoryHy: string;
  promptEs: string;
  promptHy: string;
  hintEs: string;
  hintHy: string;
  answerEs: string;
  answerHy: string;
  choicesEs: string[];
}

function buildGrandFinalRounds(difficulty: 'facil' | 'normal' | 'campeon'): FinalRoundItem[] {
  const m1 = generateMathChallenge('multiplicacion', difficulty);
  const m2 = generateMathChallenge('logica', difficulty);
  const fb = FOOTBALL_TASKS[Math.floor(Math.random() * FOOTBALL_TASKS.length)];
  const mn = MYSTERY_NUMBER_RIDDLES[Math.floor(Math.random() * MYSTERY_NUMBER_RIDDLES.length)];
  const sq = SEQUENCES_DATA[Math.floor(Math.random() * SEQUENCES_DATA.length)];
  const wa = WHO_AM_I_DATA[Math.floor(Math.random() * WHO_AM_I_DATA.length)];
  const tf = TRUE_FALSE_DATA[Math.floor(Math.random() * TRUE_FALSE_DATA.length)];
  const tc = THREE_CLUES_RIDDLES[Math.floor(Math.random() * THREE_CLUES_RIDDLES.length)];
  const gr = GRAMMAR_ITEMS[Math.floor(Math.random() * GRAMMAR_ITEMS.length)];
  const bz = BLITZ_QUESTIONS[Math.floor(Math.random() * BLITZ_QUESTIONS.length)];

  return [
    { categoryEs: 'Ronda 1 · Matemáticas', categoryHy: 'Փուլ 1 · Մաթեմատիկա', promptEs: m1.questionEs, promptHy: m1.questionHy, hintEs: m1.hintEs, hintHy: m1.hintHy, answerEs: m1.answerEs, answerHy: m1.answerHy, choicesEs: m1.choicesEs },
    { categoryEs: 'Ronda 2 · Fútbol', categoryHy: 'Փուլ 2 · Ֆուտբոլ', promptEs: fb.questionEs, promptHy: fb.questionHy, hintEs: fb.hintEs, hintHy: fb.hintHy, answerEs: fb.answerEs, answerHy: fb.answerHy, choicesEs: fb.choicesEs },
    { categoryEs: 'Ronda 3 · Número Misterioso', categoryHy: 'Փուլ 3 · Խորհրդավոր թիվ', promptEs: mn.cluesEs.join(' '), promptHy: mn.cluesHy.join(' '), hintEs: mn.cluesEs[3], hintHy: mn.cluesHy[3], answerEs: `${numberToSpanish(mn.answer)} (${mn.answer})`, answerHy: numberToArmenian(mn.answer), choicesEs: [numberToSpanish(mn.answer), numberToSpanish(mn.answer + 3)] },
    { categoryEs: 'Ronda 4 · Secuencia Lógica', categoryHy: 'Փուլ 4 · Հաջորդականություն', promptEs: `Continúa la secuencia: ${sq.itemsEs.join(', ')}...`, promptHy: `Շարունակիր շարքը՝ ${sq.itemsHy.join(', ')}...`, hintEs: sq.hintEs, hintHy: sq.hintHy, answerEs: `${sq.answerEs} — ${sq.ruleEs}`, answerHy: `${sq.answerHy} — ${sq.ruleHy}`, choicesEs: sq.choicesEs },
    { categoryEs: 'Ronda 5 · ¿Quién soy?', categoryHy: 'Փուլ 5 · Ո՞վ եմ ես', promptEs: wa.cluesEs.join(' '), promptHy: wa.cluesHy.join(' '), hintEs: wa.cluesEs[wa.cluesEs.length - 1], hintHy: wa.cluesHy[wa.cluesHy.length - 1], answerEs: wa.answerEs, answerHy: wa.answerHy, choicesEs: wa.choicesEs },
    { categoryEs: 'Ronda 6 · Verdad o Mentira', categoryHy: 'Փուլ 6 · Ճի՞շտ, թե՞ սուտ', promptEs: tf.statementEs, promptHy: tf.statementHy, hintEs: tf.hintEs, hintHy: tf.hintHy, answerEs: tf.explanationEs, answerHy: tf.explanationHy, choicesEs: ['Verdadero', 'Falso'] },
    { categoryEs: 'Ronda 7 · Tres Pistas', categoryHy: 'Փուլ 7 · Երեք հուշում', promptEs: tc.cluesEs.join(' '), promptHy: tc.cluesHy.join(' '), hintEs: tc.cluesEs[2], hintHy: tc.cluesHy[2], answerEs: tc.answerEs, answerHy: tc.answerHy, choicesEs: [tc.answerEs, tc.distractorEs] },
    { categoryEs: 'Ronda 8 · Gramática', categoryHy: 'Փուլ 8 · Քերականություն', promptEs: `Completa: ${gr.sentenceEs}`, promptHy: gr.sentenceHy, hintEs: gr.hintEs, hintHy: gr.hintHy, answerEs: `${gr.correct} (${gr.explainEs})`, answerHy: gr.explainHy, choicesEs: gr.options.slice(0, 2) },
    { categoryEs: 'Ronda 9 · Lógica Matemática', categoryHy: 'Փուլ 9 · Մաթեմատիկական տրամաբանություն', promptEs: m2.questionEs, promptHy: m2.questionHy, hintEs: m2.hintEs, hintHy: m2.hintHy, answerEs: m2.answerEs, answerHy: m2.answerHy, choicesEs: m2.choicesEs },
    { categoryEs: 'Ronda 10 · Situación Oral Final', categoryHy: 'Փուլ 10 · Եզրափակիչ բանավոր առաջադրանք', promptEs: bz.qEs, promptHy: bz.qHy, hintEs: `Ejemplo corto: ${bz.shortEs}`, hintHy: bz.shortHy, answerEs: bz.fullEs, answerHy: bz.fullHy, choicesEs: [bz.shortEs, bz.fullEs] },
  ];
}

export const GameGranFinal: React.FC<GameComponentProps> = ({
  state,
  onAwardPoints,
  onSwapRoles,
  onFinishRound,
  onOpenRules,
}) => {
  const [rounds, setRounds] = useState<FinalRoundItem[]>(() =>
    buildGrandFinalRounds(state.settings.difficulty)
  );
  const [roundIdx, setRoundIdx] = useState(0);
  const [razFinalPts, setRazFinalPts] = useState(0);
  const [profFinalPts, setProfFinalPts] = useState(0);
  const [finished, setFinished] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);
  const [showTranslation, setShowTranslation] = useState(false);
  const [hintStep, setHintStep] = useState(0);

  const cur = rounds[roundIdx];

  const awardRound = (winner: 'raz' | 'profesora' | 'equipo') => {
    soundEngine.playCorrect();
    const pts = roundIdx === rounds.length - 1 ? 50 : 30;
    if (winner === 'raz') setRazFinalPts((p) => p + pts);
    else if (winner === 'profesora') setProfFinalPts((p) => p + pts);
    else {
      setRazFinalPts((p) => p + pts);
      setProfFinalPts((p) => p + pts);
    }
    onAwardPoints(winner, pts, `¡Puntos de la Gran Final (${cur.categoryEs})!`, 'Մեծ եզրափակչի միավորներ։');

    if (roundIdx + 1 >= rounds.length) {
      setFinished(true);
      soundEngine.playGoal();
      soundEngine.speakSpanish('¡Felicidades campeones! ¡Habéis completado La Gran Final de Raz Siete!');
    } else {
      setRoundIdx((i) => i + 1);
      setShowAnswer(false);
      setHintStep(0);
      if (state.mode === 'vs-profesora') onSwapRoles();
    }
  };

  const restartFinal = () => {
    setRounds(buildGrandFinalRounds(state.settings.difficulty));
    setRoundIdx(0);
    setRazFinalPts(0);
    setProfFinalPts(0);
    setFinished(false);
    setShowAnswer(false);
    setHintStep(0);
  };

  if (finished) {
    const champion =
      razFinalPts > profFinalPts
        ? 'RAZ 7'
        : profFinalPts > razFinalPts
        ? 'PROFESORA'
        : 'RAZ 7 & PROFESORA (¡EMPATE DE CAMPEONES!)';

    return (
      <div className="bg-[#14161D] border border-amber-500/45 rounded-2xl p-8 text-center space-y-6">
        <div className="w-36 h-36 mx-auto rounded-2xl overflow-hidden border-2 border-amber-400 shadow-2xl">
          <img
            src={ASSETS.trophyCup}
            alt="Copa de Campeones"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="space-y-2">
          <p className="text-xs font-bold text-amber-400">
            CEREMONIA DE PREMIACIÓN · ՊԱՐԳԵՎԱՏՐՄԱՆ ԱՐԱՐՈՂՈՒԹՅՈՒՆ
          </p>
          <h2 className="text-4xl sm:text-5xl font-display font-extrabold text-white">
            🏆 {champion}
          </h2>
          <p className="text-base text-zinc-300">
            <EsText
              text="RAZ 7 — JUEGA, PIENSA, HABLA Y GANA."
              hy="Խաղա՛, մտածի՛ր, խոսի՛ր և հաղթի՛ր։"
              wordLevel={false}
            />
          </p>
          <p className="text-sm text-amber-300">Խաղա՛, մտածի՛ր, խոսի՛ր և հաղթի՛ր։</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg mx-auto">
          <div className="p-4 rounded-xl bg-[#1A1D28] border border-orange-500/40">
            <p className="text-xs text-zinc-400">RAZ 7 · Puntos en la Final</p>
            <p className="text-3xl font-mono font-extrabold text-orange-400 tabular-nums mt-1">
              {razFinalPts}
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#1A1D28] border border-amber-500/40">
            <p className="text-xs text-zinc-400">PROFESORA · Puntos en la Final</p>
            <p className="text-3xl font-mono font-extrabold text-amber-400 tabular-nums mt-1">
              {profFinalPts}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => onFinishRound(razFinalPts, profFinalPts)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-black font-extrabold text-sm cursor-pointer"
          >
            <Award className="w-4 h-4" /> Abrir Hablamos Juntos
          </button>
          <button
            type="button"
            onClick={restartFinal}
            className="px-6 py-3 rounded-xl bg-orange-500 hover:bg-orange-400 text-black font-bold text-sm cursor-pointer"
          >
            Jugar otra Gran Final
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#14161D] border border-amber-500/35 rounded-2xl p-6 space-y-6">
      {/* Progress Bar */}
      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-bold text-amber-400">
            {cur.categoryEs} · {cur.categoryHy}
          </span>
          <span className="font-mono text-zinc-300 tabular-nums">
            Final: RAZ {razFinalPts} — PROF {profFinalPts} · Ronda {roundIdx + 1}/{rounds.length}
          </span>
        </div>
        <div className="h-2 rounded-full bg-[#1F2330] overflow-hidden">
          <div
            style={{ width: `${((roundIdx + 1) / rounds.length) * 100}%` }}
            className="h-full bg-gradient-to-r from-orange-500 to-amber-400 transition-all duration-300"
          />
        </div>
      </div>

      <div className="p-6 rounded-xl bg-[#1A1D28] border border-white/10 space-y-2">
        <p className="text-xl sm:text-2xl font-bold text-white leading-snug">
          <EsText text={cur.promptEs} hy={cur.promptHy} />
        </p>
        {showTranslation && <p className="text-sm text-amber-300">{cur.promptHy}</p>}
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => awardRound('raz')}
          className="px-5 py-3 rounded-xl bg-orange-500 hover:bg-orange-400 text-black font-bold text-sm cursor-pointer"
        >
          Punto para RAZ 7 (+{roundIdx === rounds.length - 1 ? 50 : 30})
        </button>
        <button
          type="button"
          onClick={() => awardRound('profesora')}
          className="px-5 py-3 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-200 font-bold text-sm cursor-pointer"
        >
          Punto para PROFESORA (+{roundIdx === rounds.length - 1 ? 50 : 30})
        </button>
        <button
          type="button"
          onClick={() => awardRound('equipo')}
          className="px-5 py-3 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-200 font-bold text-sm cursor-pointer"
        >
          ¡Punto para los dos!
        </button>
      </div>

      {showAnswer && (
        <div className="p-4 rounded-xl bg-[#1B1F2B] border border-emerald-500/35 space-y-1">
          <p className="text-xs font-bold text-emerald-400">Respuesta:</p>
          <p className="text-lg font-bold text-white">
            <EsText text={cur.answerEs} hy={cur.answerHy} />
          </p>
          <p className="text-xs text-amber-200">{cur.answerHy}</p>
        </div>
      )}

      <ProgressiveSupportBox
        hintStep={hintStep}
        hintEs={cur.hintEs}
        hintHy={cur.hintHy}
        choicesEs={cur.choicesEs}
        answerEs={cur.answerEs}
        answerHy={cur.answerHy}
        showTranslation={showTranslation}
      />

      <GameControlBar
        onShowAnswer={() => {
          soundEngine.playClick();
          setShowAnswer((v) => !v);
        }}
        answerVisible={showAnswer}
        onHint={() => {
          soundEngine.playHint();
          setHintStep((s) => Math.min(3, s + 1));
        }}
        hintStep={hintStep}
        onTranslate={() => {
          soundEngine.playClick();
          setShowTranslation((v) => !v);
        }}
        translationVisible={showTranslation}
        onListen={() => soundEngine.speakSpanish(cur.promptEs)}
        onHowToPlay={onOpenRules}
        onNext={() => {
          soundEngine.playClick();
          if (roundIdx + 1 < rounds.length) {
            setRoundIdx((i) => i + 1);
            setShowAnswer(false);
            setHintStep(0);
          } else {
            setFinished(true);
          }
        }}
        onSwapRoles={onSwapRoles}
      />
    </div>
  );
};
