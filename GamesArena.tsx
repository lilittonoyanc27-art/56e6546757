import React, { useState, useMemo } from 'react';
import {
  Trophy,
  RotateCw,
  CheckCircle2,
  XCircle,
  Plus,
  Flag,
  Zap,
  Volume2,
  Sparkles,
} from 'lucide-react';
import { GameComponentProps } from './types';
import {
  FOOTBALL_STAGES,
  FOOTBALL_TASKS,
  WHEEL_SECTORS,
  WHEEL_TASKS,
  WHO_AM_I_DATA,
  TRUE_FALSE_DATA,
} from './dataGamesPart1';
import {
  RACE_TRACKS,
  RACE_CARS,
  RACE_CHALLENGES,
  RACE_EXPRESSIONS,
} from './dataGamesPart2';
import { randomEncouragement } from './dataSpecialGames';
import { soundEngine } from './sound';
import { EsText, GameControlBar, ProgressiveSupportBox } from './uiShared';

// ================= GAME 5: LA COPA DE FÚTBOL =================
export const GameCopaFutbol: React.FC<GameComponentProps> = ({
  state,
  onAwardPoints,
  onSwapRoles,
  onFinishRound,
  onOpenRules,
}) => {
  const [stageIdx, setStageIdx] = useState(0);
  const [taskIdx, setTaskIdx] = useState(0);
  const [goalsRaz, setGoalsRaz] = useState(0);
  const [goalsRival, setGoalsRival] = useState(0);
  const [penaltyUnlocked, setPenaltyUnlocked] = useState(false);
  const [shotZone, setShotZone] = useState<number | null>(null);
  const [keeperZone, setKeeperZone] = useState<number | null>(null);
  const [penaltyResult, setPenaltyResult] = useState<'gol' | 'parada' | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [showTranslation, setShowTranslation] = useState(false);
  const [hintStep, setHintStep] = useState(0);

  const stage = FOOTBALL_STAGES[stageIdx];
  const task = FOOTBALL_TASKS[taskIdx % FOOTBALL_TASKS.length];

  const handleNextTask = () => {
    setTaskIdx((i) => (i + 1) % FOOTBALL_TASKS.length);
    setPenaltyUnlocked(false);
    setShotZone(null);
    setKeeperZone(null);
    setPenaltyResult(null);
    setShowAnswer(false);
    setHintStep(0);
  };

  const unlockPenalty = () => {
    soundEngine.playCorrect();
    setPenaltyUnlocked(true);
    setShowAnswer(true);
    onAwardPoints(
      state.mode === 'equipo' ? 'equipo' : state.activeTurn,
      15,
      '¡Reto de fútbol superado! Penalti desbloqueado.',
      'Ֆուտբոլային առաջադրանքը հաղթահարված է։ 11-մետրանոցը բացված է։'
    );
  };

  const shootPenalty = (zone: number) => {
    if (!penaltyUnlocked || penaltyResult !== null) return;
    // Slightly favorable odds (1 in 5 chance keeper guesses exact same corner) so it's thrilling and rewarding
    const keeper = Math.floor(Math.random() * 5);
    setShotZone(zone);
    setKeeperZone(keeper);
    const isGoal = keeper !== zone;
    if (isGoal) {
      soundEngine.playGoal();
      setPenaltyResult('gol');
      setGoalsRaz((g) => g + 1);
      onAwardPoints(
        state.mode === 'equipo' ? 'equipo' : state.activeTurn,
        25,
        '¡GOLAZO de penalti!',
        'Հրաշալի ԳՈԼ 11-մետրանոցից։'
      );
      soundEngine.speakSpanish('¡Golazo! ¡Gran jugada, campeón!');
      // Advance tournament stage after scoring!
      if (stageIdx < FOOTBALL_STAGES.length - 1) {
        setTimeout(() => setStageIdx((s) => Math.min(FOOTBALL_STAGES.length - 1, s + 1)), 1200);
      }
    } else {
      soundEngine.playGentleTryAgain();
      setPenaltyResult('parada');
      setGoalsRival((g) => g + 1);
      soundEngine.speakSpanish('¡Buena parada del portero! ¡Inténtalo otra vez!');
    }
  };

  const zoneCoords: { labelEs: string; x: number; y: number }[] = [
    { labelEs: 'Arriba izquierda', x: 24, y: 26 },
    { labelEs: 'Centro arriba', x: 50, y: 24 },
    { labelEs: 'Arriba derecha', x: 76, y: 26 },
    { labelEs: 'Abajo izquierda', x: 26, y: 66 },
    { labelEs: 'Abajo derecha', x: 74, y: 66 },
  ];

  return (
    <div className="space-y-5">
      {/* Tournament Bracket Strip */}
      <div className="bg-[#14161D] border border-white/10 rounded-xl p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="text-xs font-semibold text-amber-400">
            Fase actual: {stage.nameEs} · {stage.nameHy} · Rival: {stage.rivalEs}
          </div>
          <div className="font-mono text-sm font-bold text-white tabular-nums">
            Marcador del torneo: <span className="text-orange-400">RAZ/PROF {goalsRaz}</span> —{' '}
            <span className="text-zinc-300">{goalsRival} CR7 FC</span>
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {FOOTBALL_STAGES.map((st, i) => (
            <button
              key={st.id}
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setStageIdx(i);
              }}
              className={`px-3 py-2 rounded-lg text-left border transition-colors cursor-pointer ${
                i === stageIdx
                  ? 'bg-orange-500 text-black border-orange-400 font-bold'
                  : i < stageIdx
                  ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30 font-semibold'
                  : 'bg-[#1B1E2A] text-zinc-400 border-white/5 hover:text-white'
              }`}
            >
              <div className="text-[11px] opacity-80">Fase {i + 1}</div>
              <div className="text-xs truncate">{st.nameEs}</div>
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Football Language Challenge */}
        <div className="lg:col-span-7 bg-[#14161D] border border-white/10 rounded-2xl p-6 space-y-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-orange-400">
              {task.kindEs} · {task.kindHy}
            </span>
            <span className="text-xs text-zinc-400">
              Rival virtual: <strong className="text-amber-300">Cristiano Ronaldo</strong>
            </span>
          </div>

          <div className="p-5 rounded-xl bg-[#1A1D28] border border-white/10 space-y-2">
            <p className="text-xl sm:text-2xl font-bold text-white leading-snug">
              <EsText text={task.questionEs} hy={task.questionHy} />
            </p>
            {showTranslation && <p className="text-sm text-amber-300">{task.questionHy}</p>}
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={unlockPenalty}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-orange-500 hover:bg-orange-400 text-black font-bold text-sm cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>¡Respondido en español! Desbloquear penalti</span>
            </button>

            <button
              type="button"
              onClick={() => onFinishRound(goalsRaz * 15, goalsRival * 10)}
              className="px-4 py-3 rounded-xl bg-[#1D202C] hover:bg-[#272B3B] text-amber-200 font-semibold text-sm border border-white/10 cursor-pointer"
            >
              Terminar y hablar
            </button>
          </div>

          {showAnswer && (
            <div className="p-4 rounded-xl bg-[#1B1F2B] border border-emerald-500/35 space-y-1">
              <p className="text-xs text-emerald-400 font-semibold">Respuesta modelo:</p>
              <p className="text-base font-bold text-white">
                <EsText text={task.answerEs} hy={task.answerHy} />
              </p>
              <p className="text-xs text-zinc-300">{task.answerHy}</p>
            </div>
          )}

          <ProgressiveSupportBox
            hintStep={hintStep}
            hintEs={task.hintEs}
            hintHy={task.hintHy}
            choicesEs={task.choicesEs}
            answerEs={task.answerEs}
            answerHy={task.answerHy}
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
            onListen={() => soundEngine.speakSpanish(task.questionEs)}
            onHowToPlay={onOpenRules}
            onNext={() => {
              soundEngine.playClick();
              handleNextTask();
            }}
            onSwapRoles={onSwapRoles}
          />
        </div>

        {/* Right: Interactive SVG Penalty Shootout */}
        <div className="lg:col-span-5 bg-[#14161D] border border-white/10 rounded-2xl p-5 flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-white">
                <EsText text="Penalti interactivo" hy="Ինտերակտիվ 11-մետրանոց" wordLevel={false} />
              </h3>
              <p className="text-xs text-zinc-400">
                {penaltyUnlocked
                  ? 'Elige una esquina de la portería para disparar'
                  : 'Responde a la pregunta para disparar a portería'}
              </p>
            </div>
            <Trophy className="w-5 h-5 text-amber-400" />
          </div>

          {/* Interactive Goal SVG */}
          <div className="relative rounded-xl overflow-hidden border border-emerald-500/30 bg-gradient-to-b from-[#0C291C] to-[#13422B] aspect-[16/11]">
            <svg viewBox="0 0 100 72" className="w-full h-full">
              {/* Stadium night sky strip */}
              <rect x="0" y="0" width="100" height="14" fill="#0B0F17" />
              {/* Floodlights */}
              <circle cx="15" cy="7" r="2.2" fill="#FDE68A" opacity="0.85" />
              <circle cx="85" cy="7" r="2.2" fill="#FDE68A" opacity="0.85" />
              {/* Goal Frame & Net */}
              <rect x="12" y="14" width="76" height="44" fill="#0A1F16" stroke="#F8FAFC" strokeWidth="2.2" />
              {[22, 32, 42, 52, 62, 72, 82].map((lx) => (
                <line key={lx} x1={lx} y1="14" x2={lx} y2="58" stroke="#FFFFFF" strokeOpacity="0.14" strokeWidth="0.5" />
              ))}
              {[24, 34, 44, 52].map((ly) => (
                <line key={ly} x1="12" y1={ly} x2="88" y2={ly} stroke="#FFFFFF" strokeOpacity="0.14" strokeWidth="0.5" />
              ))}
              {/* Pitch stripes */}
              <rect x="0" y="58" width="100" height="14" fill="#15803D" />
              <line x1="0" y1="58" x2="100" y2="58" stroke="#FFFFFF" strokeWidth="0.8" />
              {/* Penalty spot */}
              <circle cx="50" cy="66" r="1.3" fill="#FFFFFF" />

              {/* Goalkeeper */}
              <g
                style={{
                  transform:
                    keeperZone !== null
                      ? `translate(${(zoneCoords[keeperZone].x - 50) * 0.65}px, ${(zoneCoords[keeperZone].y - 42) * 0.3}px)`
                      : 'translate(0px, 0px)',
                  transition: 'transform 350ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              >
                <circle cx="50" cy="34" r="4" fill="#FBBF24" />
                <rect x="44" y="38" width="12" height="13" rx="3" fill="#F97316" />
                <line x1="44" y1="41" x2="36" y2="37" stroke="#F97316" strokeWidth="2.5" strokeLinecap="round" />
                <line x1="56" y1="41" x2="64" y2="37" stroke="#F97316" strokeWidth="2.5" strokeLinecap="round" />
              </g>

              {/* Shot Ball */}
              <circle
                cx={shotZone !== null ? zoneCoords[shotZone].x : 50}
                cy={shotZone !== null ? zoneCoords[shotZone].y * 0.72 : 64}
                r={shotZone !== null ? 3.2 : 4}
                fill="#FFFFFF"
                stroke="#111827"
                strokeWidth="0.9"
                style={{ transition: 'all 320ms cubic-bezier(0.16, 1, 0.3, 1)' }}
              />
            </svg>

            {/* Clickable Shot Targets */}
            {penaltyUnlocked && penaltyResult === null && (
              <div className="absolute inset-0">
                {zoneCoords.map((z, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => shootPenalty(idx)}
                    style={{ left: `${z.x}%`, top: `${z.y * 0.78}%` }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-orange-500/85 hover:bg-amber-400 text-black font-extrabold text-xs shadow-lg border-2 border-white flex items-center justify-center cursor-pointer transition-transform hover:scale-110"
                    title={z.labelEs}
                  >
                    ⚽
                  </button>
                ))}
              </div>
            )}
          </div>

          {penaltyResult === 'gol' && (
            <div className="p-3.5 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-center space-y-1">
              <p className="text-lg font-extrabold text-emerald-300">¡GOOOOOL! ¡SIUUU!</p>
              <p className="text-xs text-zinc-200">Գո՜լ։ Հրաշալի հարված էր, կապիտան։</p>
            </div>
          )}

          {penaltyResult === 'parada' && (
            <div className="p-3.5 rounded-xl bg-amber-500/20 border border-amber-500/40 text-center space-y-1">
              <p className="text-base font-bold text-amber-200">¡Parada del portero! ¡Sigue adelante!</p>
              <p className="text-xs text-zinc-300">Դարպասապահը բռնեց։ Փորձիր հաջորդ հարվածը։</p>
            </div>
          )}

          <div className="p-3.5 rounded-xl bg-[#1A1D28] border border-white/10 text-xs text-zinc-300 space-y-1">
            <p className="font-semibold text-amber-300">Comentario de Cristiano Ronaldo:</p>
            <p>
              <EsText
                text={
                  penaltyResult === 'gol'
                    ? '«¡Increíble disparo, Raz! Tienes talento de número siete.»'
                    : '«¡Concentración, campeón! Responde en español y marca un golazo.»'
                }
                hy={
                  penaltyResult === 'gol'
                    ? '«Անհավանական հարված, Ռա՛զ։ Դու 7 համարի տաղանդ ունես։»'
                    : '«Կենտրոնացի՛ր, չեմպիոն։ Պատասխանիր իսպաներեն և գոլ խփիր։»'
                }
              />
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

// ================= GAME 6: LA RULETA DE LA SUERTE =================
export const GameRuletaSuerte: React.FC<GameComponentProps> = ({
  state,
  onAwardPoints,
  onSwapRoles,
  onFinishRound,
  onOpenRules,
}) => {
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [selectedSector, setSelectedSector] = useState(WHEEL_SECTORS[0]);
  const [currentTask, setCurrentTask] = useState(WHEEL_TASKS[0]);
  const [multiplier, setMultiplier] = useState(1);
  const [specialBanner, setSpecialBanner] = useState<{ es: string; hy: string } | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [showTranslation, setShowTranslation] = useState(false);
  const [hintStep, setHintStep] = useState(0);

  const spinWheel = () => {
    if (spinning) return;
    setSpinning(true);
    setShowAnswer(false);
    setHintStep(0);
    setSpecialBanner(null);

    const sectorCount = WHEEL_SECTORS.length;
    const sectorAngle = 360 / sectorCount;
    const targetIdx = Math.floor(Math.random() * sectorCount);
    const extraSpins = 5 * 360;
    // Align pointer at top (270deg / 0deg offset)
    const targetAngle = 360 - (targetIdx * sectorAngle + sectorAngle / 2);
    const nextRot = rotation - (rotation % 360) + extraSpins + targetAngle;
    setRotation(nextRot);

    // Tick sound cadence
    let ticks = 0;
    const tickTimer = window.setInterval(() => {
      soundEngine.playTick();
      ticks++;
      if (ticks > 10) clearInterval(tickTimer);
    }, 180);

    window.setTimeout(() => {
      clearInterval(tickTimer);
      setSpinning(false);
      const sec = WHEEL_SECTORS[targetIdx];
      setSelectedSector(sec);

      if (sec.special === 'doble') {
        setMultiplier(2);
        soundEngine.playFanfare();
        setSpecialBanner({
          es: '¡PUNTOS DOBLES! El próximo reto vale ×2 puntos.',
          hy: 'ԿՐԿՆԱԿԻ ՄԻԱՎՈՐՆԵՐ։ Հաջորդ առաջադրանքը արժե ×2 միավոր։',
        });
        setCurrentTask(WHEEL_TASKS[Math.floor(Math.random() * WHEEL_TASKS.length)]);
      } else if (sec.special === 'turno_extra') {
        setMultiplier(1);
        soundEngine.playFanfare();
        setSpecialBanner({
          es: '¡TURNO EXTRA! Mantienes tu turno y sumas +10 puntos gratis.',
          hy: 'ԼՐԱՑՈՒՑԻՉ ՔԱՅԼ։ Հերթը քեզ մոտ է մնում և ստանում ես +10 անվճար միավոր։',
        });
        onAwardPoints(state.mode === 'equipo' ? 'equipo' : state.activeTurn, 10, 'Turno extra en la ruleta', 'Լրացուցիչ քայլ անիվի վրա');
        setCurrentTask(WHEEL_TASKS[Math.floor(Math.random() * WHEEL_TASKS.length)]);
      } else if (sec.special === 'pista_gratis') {
        setMultiplier(1);
        soundEngine.playHint();
        setHintStep(1);
        setSpecialBanner({
          es: '¡PISTA GRATIS! Ya tienes la primera pista abierta.',
          hy: 'ԱՆՎՃԱՐ ՀՈՒՇՈՒՄ։ Առաջին հուշումն արդեն բացված է։',
        });
        setCurrentTask(WHEEL_TASKS[Math.floor(Math.random() * WHEEL_TASKS.length)]);
      } else if (sec.special === 'reto_bonus') {
        setMultiplier(2);
        soundEngine.playFanfare();
        setSpecialBanner({
          es: '¡RETO BONUS! Supera este reto para ganar +40 puntos.',
          hy: 'ԲՈՆՈՒՍ ԱՌԱՋԱԴՐԱՆՔ։ Հաղթահարիր այս մարտահրավերը և ստացիր +40 միավոր։',
        });
        setCurrentTask(WHEEL_TASKS[Math.floor(Math.random() * WHEEL_TASKS.length)]);
      } else {
        setMultiplier(1);
        soundEngine.playCorrect();
        const matching = WHEEL_TASKS.filter((t) => t.category === sec.id);
        const chosen =
          matching.length > 0
            ? matching[Math.floor(Math.random() * matching.length)]
            : WHEEL_TASKS[Math.floor(Math.random() * WHEEL_TASKS.length)];
        setCurrentTask(chosen);
      }
    }, 2400);
  };

  const sectorCount = WHEEL_SECTORS.length;
  const sliceDeg = 360 / sectorCount;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left: Spinning SVG Wheel */}
      <div className="lg:col-span-5 bg-[#14161D] border border-white/10 rounded-2xl p-6 flex flex-col items-center space-y-5">
        <div className="relative w-72 h-72 sm:w-80 sm:h-80">
          {/* Pointer Triangle */}
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10 w-0 h-0 border-l-[12px] border-l-transparent border-r-[12px] border-r-transparent border-t-[20px] border-t-amber-400 drop-shadow" />

          <svg
            viewBox="0 0 200 200"
            className="w-full h-full drop-shadow-2xl"
            style={{
              transform: `rotate(${rotation}deg)`,
              transition: spinning ? 'transform 2.4s cubic-bezier(0.15, 0.85, 0.2, 1)' : 'none',
            }}
          >
            <circle cx="100" cy="100" r="98" fill="#0B0C10" stroke="#F59E0B" strokeWidth="3" />
            {WHEEL_SECTORS.map((sec, i) => {
              const startAngle = (i * sliceDeg - 90) * (Math.PI / 180);
              const endAngle = ((i + 1) * sliceDeg - 90) * (Math.PI / 180);
              const x1 = 100 + 94 * Math.cos(startAngle);
              const y1 = 100 + 94 * Math.sin(startAngle);
              const x2 = 100 + 94 * Math.cos(endAngle);
              const y2 = 100 + 94 * Math.sin(endAngle);
              const midDeg = i * sliceDeg + sliceDeg / 2 - 90;
              return (
                <g key={sec.id}>
                  <path
                    d={`M100,100 L${x1},${y1} A94,94 0 0,1 ${x2},${y2} Z`}
                    fill={sec.color}
                    stroke="#0B0C10"
                    strokeWidth="1.2"
                  />
                  <text
                    x="100"
                    y="100"
                    fill="#FFFFFF"
                    fontSize="6.4"
                    fontWeight="700"
                    textAnchor="end"
                    transform={`rotate(${midDeg}, 100, 100) translate(88, 2)`}
                  >
                    {sec.labelEs}
                  </text>
                </g>
              );
            })}
            <circle cx="100" cy="100" r="17" fill="#0B0C10" stroke="#F97316" strokeWidth="3" />
            <text x="100" y="103" textAnchor="middle" fill="#FDE68A" fontSize="9" fontWeight="800">
              RAZ 7
            </text>
          </svg>
        </div>

        <button
          type="button"
          onClick={spinWheel}
          disabled={spinning}
          className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-orange-500 hover:bg-orange-400 disabled:opacity-60 text-black font-extrabold text-base cursor-pointer transition-colors"
        >
          <RotateCw className={`w-5 h-5 ${spinning ? 'animate-spin' : ''}`} />
          <span>{spinning ? 'Girando la ruleta...' : '¡GIRAR LA RULETA!'}</span>
        </button>

        <div className="text-center text-xs text-zinc-400">
          Categoría actual:{' '}
          <strong className="text-amber-300">
            {selectedSector.labelEs} ({selectedSector.labelHy})
          </strong>
        </div>
      </div>

      {/* Right: Current Challenge */}
      <div className="lg:col-span-7 bg-[#14161D] border border-white/10 rounded-2xl p-6 space-y-5">
        {specialBanner && (
          <div className="p-4 rounded-xl bg-amber-500/20 border border-amber-400/50 space-y-0.5">
            <p className="text-sm font-extrabold text-amber-200">
              <EsText text={specialBanner.es} hy={specialBanner.hy} />
            </p>
            <p className="text-xs text-amber-100/80">{specialBanner.hy}</p>
          </div>
        )}

        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-orange-400">
            {selectedSector.labelEs} · {selectedSector.labelHy}
          </span>
          <span className="font-mono text-xs font-bold text-amber-300">
            Premio: +{20 * multiplier} pts
          </span>
        </div>

        <div className="p-5 rounded-xl bg-[#1A1D28] border border-white/10 space-y-2">
          <p className="text-xl sm:text-2xl font-bold text-white leading-snug">
            <EsText text={currentTask.promptEs} hy={currentTask.promptHy} />
          </p>
          {showTranslation && <p className="text-sm text-amber-300">{currentTask.promptHy}</p>}
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => {
              soundEngine.playCorrect();
              setShowAnswer(true);
              onAwardPoints(
                state.mode === 'equipo' ? 'equipo' : state.activeTurn,
                20 * multiplier,
                `¡Reto de ${selectedSector.labelEs} completado!`,
                `${selectedSector.labelHy} առաջադրանքը կատարված է։`
              );
            }}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-sm font-bold text-emerald-200 cursor-pointer"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>¡Reto completado! (+{20 * multiplier})</span>
          </button>

          <button
            type="button"
            onClick={() => onFinishRound(20, 0)}
            className="px-4 py-3 rounded-xl bg-[#1D202C] hover:bg-[#262B3A] border border-white/10 text-sm font-semibold text-amber-200 cursor-pointer"
          >
            Hablamos juntos
          </button>
        </div>

        {showAnswer && (
          <div className="p-4 rounded-xl bg-[#1B1F2B] border border-emerald-500/35 space-y-1">
            <p className="text-xs text-emerald-400 font-semibold">Ejemplo de respuesta:</p>
            <p className="text-base font-bold text-white">
              <EsText text={currentTask.answerEs} hy={currentTask.answerHy} />
            </p>
            <p className="text-xs text-zinc-300">{currentTask.answerHy}</p>
          </div>
        )}

        <ProgressiveSupportBox
          hintStep={hintStep}
          hintEs={currentTask.hintEs}
          hintHy={currentTask.hintHy}
          choicesEs={currentTask.choicesEs}
          answerEs={currentTask.answerEs}
          answerHy={currentTask.answerHy}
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
          onListen={() => soundEngine.speakSpanish(currentTask.promptEs)}
          onHowToPlay={onOpenRules}
          onNext={spinWheel}
          onSwapRoles={onSwapRoles}
        />
      </div>
    </div>
  );
};

// ================= GAME 7: ¿QUIÉN SOY? =================
export const GameQuienSoy: React.FC<GameComponentProps> = ({
  state,
  onAwardPoints,
  onSwapRoles,
  onFinishRound,
  onOpenRules,
  onAddCustomSecret,
}) => {
  const [catFilter, setCatFilter] = useState('todos');
  const [showCustomMaker, setShowCustomMaker] = useState(false);
  const [customAnswer, setCustomAnswer] = useState('');
  const [customClue1, setCustomClue1] = useState('');
  const [customClue2, setCustomClue2] = useState('');
  const [customClue3, setCustomClue3] = useState('');

  const customItems = useMemo(
    () =>
      state.customSecrets
        .filter((s) => s.type === 'personaje')
        .map((s) => ({
          id: s.id,
          category: 'objetos' as const,
          categoryEs: 'Creado en clase',
          categoryHy: 'Դասին ստեղծված',
          cluesEs: s.cluesEs,
          cluesHy: s.cluesHy,
          answerEs: s.value,
          answerHy: s.value,
          choicesEs: [s.value, 'Cristiano Ronaldo'],
        })),
    [state.customSecrets]
  );

  const pool = useMemo(() => {
    const all = [...customItems, ...WHO_AM_I_DATA];
    return catFilter === 'todos' ? all : all.filter((i) => i.category === catFilter);
  }, [catFilter, customItems]);

  const [idx, setIdx] = useState(0);
  const [revealedCount, setRevealedCount] = useState(2);
  const [showAnswer, setShowAnswer] = useState(false);
  const [showTranslation, setShowTranslation] = useState(false);
  const [hintStep, setHintStep] = useState(0);

  const card = pool[idx % pool.length];

  const handleSaveCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customAnswer.trim() || !customClue1.trim()) return;
    const clues = [customClue1.trim(), customClue2.trim() || 'Adivina quién soy.', customClue3.trim() || '¡Tú puedes!'];
    onAddCustomSecret({
      type: 'personaje',
      author: state.activeTurn,
      value: customAnswer.trim(),
      cluesEs: clues,
      cluesHy: clues.map(() => 'Դասին գրված հուշում'),
    });
    setCustomAnswer('');
    setCustomClue1('');
    setCustomClue2('');
    setCustomClue3('');
    setShowCustomMaker(false);
    setCatFilter('todos');
    setIdx(0);
    setShowAnswer(false);
    setRevealedCount(2);
    soundEngine.playCorrect();
    onSwapRoles();
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 bg-[#14161D] border border-white/10 rounded-xl p-3">
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'todos', label: 'Todos' },
            { id: 'deportistas', label: 'Deportistas' },
            { id: 'animales', label: 'Animales' },
            { id: 'profesiones', label: 'Profesiones' },
            { id: 'objetos', label: 'Objetos' },
            { id: 'transportes', label: 'Transportes' },
            { id: 'comida', label: 'Comida' },
          ].map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setCatFilter(c.id);
                setIdx(0);
                setRevealedCount(2);
                setShowAnswer(false);
                setHintStep(0);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold cursor-pointer ${
                catFilter === c.id ? 'bg-orange-500 text-black' : 'bg-[#1D202C] text-zinc-300 hover:bg-[#272B3B]'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            setShowCustomMaker((v) => !v);
          }}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/35 text-xs sm:text-sm font-semibold text-amber-200 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Inventar personaje secreto</span>
        </button>
      </div>

      {showCustomMaker && (
        <form
          onSubmit={handleSaveCustom}
          className="bg-[#181B25] border border-amber-500/40 rounded-xl p-5 space-y-3"
        >
          <p className="text-sm font-bold text-amber-300">
            Crea tu propia adivinanza para tu rival (se oculta la respuesta y cambia el turno):
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <input
              type="text"
              value={customAnswer}
              onChange={(e) => setCustomAnswer(e.target.value)}
              placeholder="Personaje / objeto secreto (ej. Benzema)"
              className="px-3.5 py-2.5 rounded-lg bg-[#0D0F14] border border-white/15 text-sm text-white"
            />
            <input
              type="text"
              value={customClue1}
              onChange={(e) => setCustomClue1(e.target.value)}
              placeholder="Pista 1 en español (ej. Juego al fútbol)"
              className="px-3.5 py-2.5 rounded-lg bg-[#0D0F14] border border-white/15 text-sm text-white"
            />
            <input
              type="text"
              value={customClue2}
              onChange={(e) => setCustomClue2(e.target.value)}
              placeholder="Pista 2 (opcional)"
              className="px-3.5 py-2.5 rounded-lg bg-[#0D0F14] border border-white/15 text-sm text-white"
            />
            <input
              type="text"
              value={customClue3}
              onChange={(e) => setCustomClue3(e.target.value)}
              placeholder="Pista 3 (opcional)"
              className="px-3.5 py-2.5 rounded-lg bg-[#0D0F14] border border-white/15 text-sm text-white"
            />
          </div>
          <button
            type="submit"
            className="px-5 py-2.5 rounded-lg bg-orange-500 hover:bg-orange-400 text-black font-bold text-sm cursor-pointer"
          >
            Guardar secreto y pasar turno
          </button>
        </form>
      )}

      <div className="bg-[#14161D] border border-white/10 rounded-2xl p-6 space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-amber-400">
              {card.categoryEs} · {card.categoryHy}
            </p>
            <h2 className="text-2xl font-bold text-white">
              <EsText text="¿Quién o qué soy?" hy="Ո՞վ կամ ի՞նչ եմ ես։" />
            </h2>
          </div>
          {revealedCount < card.cluesEs.length && (
            <button
              type="button"
              onClick={() => {
                soundEngine.playHint();
                setRevealedCount((c) => Math.min(card.cluesEs.length, c + 1));
              }}
              className="px-3.5 py-2 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/35 text-xs font-semibold text-amber-200 cursor-pointer"
            >
              Abrir otra pista ({revealedCount}/{card.cluesEs.length})
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {card.cluesEs.slice(0, revealedCount).map((cl, i) => (
            <div key={i} className="p-4 rounded-xl bg-[#1A1D28] border border-white/10 space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-orange-400">Pista {i + 1}</span>
                <button
                  type="button"
                  onClick={() => soundEngine.speakSpanish(cl)}
                  className="text-zinc-400 hover:text-amber-300 cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
              <p className="text-base font-medium text-white">
                <EsText text={cl} hy={card.cluesHy[i]} />
              </p>
              {showTranslation && <p className="text-xs text-amber-300">{card.cluesHy[i]}</p>}
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => {
              soundEngine.playGoal();
              setShowAnswer(true);
              setRevealedCount(card.cluesEs.length);
              onAwardPoints(
                state.mode === 'equipo' ? 'equipo' : state.activeTurn,
                25,
                `¡Adivinaste: ${card.answerEs}!`,
                `Գուշակեցիր՝ ${card.answerHy}`
              );
              soundEngine.speakSpanish(`¡Correcto! ${card.answerEs}`);
            }}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-sm font-bold text-emerald-200 cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            <span>¡Lo adiviné! (+25 puntos)</span>
          </button>

          <button
            type="button"
            onClick={() => onFinishRound(25, 0)}
            className="px-4 py-3 rounded-xl bg-[#1D202C] hover:bg-[#272B3B] border border-white/10 text-sm font-semibold text-amber-200 cursor-pointer"
          >
            Hablamos juntos
          </button>
        </div>

        {showAnswer && (
          <div className="p-4 rounded-xl bg-[#1B1F2B] border border-emerald-500/40 flex items-center justify-between">
            <div>
              <p className="text-xs text-emerald-400 font-semibold">Respuesta:</p>
              <p className="text-2xl font-extrabold text-white">
                <EsText text={card.answerEs} hy={card.answerHy} />
              </p>
              <p className="text-sm text-amber-200">{card.answerHy}</p>
            </div>
            <button
              type="button"
              onClick={() => soundEngine.speakSpanish(card.answerEs)}
              className="p-2.5 rounded-lg bg-emerald-500/20 text-emerald-300 cursor-pointer"
            >
              <Volume2 className="w-5 h-5" />
            </button>
          </div>
        )}

        <ProgressiveSupportBox
          hintStep={hintStep}
          hintEs={card.cluesEs[card.cluesEs.length - 1]}
          hintHy={card.cluesHy[card.cluesHy.length - 1]}
          choicesEs={card.choicesEs}
          answerEs={card.answerEs}
          answerHy={card.answerHy}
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
            setRevealedCount(card.cluesEs.length);
            setHintStep((s) => Math.min(3, s + 1));
          }}
          hintStep={hintStep}
          onTranslate={() => {
            soundEngine.playClick();
            setShowTranslation((v) => !v);
          }}
          translationVisible={showTranslation}
          onListen={() => soundEngine.speakSpanish(card.cluesEs.slice(0, revealedCount).join(' '))}
          onHowToPlay={onOpenRules}
          onNext={() => {
            soundEngine.playClick();
            setIdx((i) => (i + 1) % pool.length);
            setRevealedCount(2);
            setShowAnswer(false);
            setHintStep(0);
          }}
          onSwapRoles={onSwapRoles}
        />
      </div>
    </div>
  );
};

// ================= GAME 8: VERDAD O MENTIRA =================
export const GameVerdadMentira: React.FC<GameComponentProps> = ({
  state,
  onAwardPoints,
  onSwapRoles,
  onFinishRound,
  onOpenRules,
}) => {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<boolean | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [showTranslation, setShowTranslation] = useState(false);
  const [hintStep, setHintStep] = useState(0);
  const [explained, setExplained] = useState(false);

  const item = TRUE_FALSE_DATA[idx % TRUE_FALSE_DATA.length];

  const handlePick = (choice: boolean) => {
    setPicked(choice);
    setShowAnswer(true);
    if (choice === item.isTrue) {
      soundEngine.playCorrect();
      onAwardPoints(
        state.mode === 'equipo' ? 'equipo' : state.activeTurn,
        15,
        '¡Verdad o Mentira acertado!',
        'Ճիշտ թե սուտ՝ ճիշտ պատասխան։'
      );
      soundEngine.speakSpanish(item.explanationEs);
    } else {
      soundEngine.playGentleTryAgain();
      soundEngine.speakSpanish(item.explanationEs);
    }
  };

  const handleNext = () => {
    setIdx((i) => (i + 1) % TRUE_FALSE_DATA.length);
    setPicked(null);
    setShowAnswer(false);
    setHintStep(0);
    setExplained(false);
  };

  return (
    <div className="bg-[#14161D] border border-white/10 rounded-2xl p-6 space-y-6">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-amber-400">
          Afirmación #{(idx % TRUE_FALSE_DATA.length) + 1} / {TRUE_FALSE_DATA.length}
        </span>
        <span className="text-xs text-zinc-400">Elige y explica tu respuesta en español</span>
      </div>

      <div className="p-6 rounded-xl bg-[#1A1D28] border border-white/10 text-center space-y-2">
        <p className="text-2xl sm:text-3xl font-bold text-white leading-snug">
          <EsText text={item.statementEs} hy={item.statementHy} />
        </p>
        {showTranslation && <p className="text-base text-amber-300 pt-1">{item.statementHy}</p>}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <button
          type="button"
          onClick={() => handlePick(true)}
          className={`flex items-center justify-center gap-3 py-5 rounded-xl border-2 text-lg font-extrabold cursor-pointer transition-all ${
            picked === true
              ? item.isTrue
                ? 'bg-emerald-500/25 border-emerald-400 text-emerald-200'
                : 'bg-amber-500/20 border-amber-400 text-amber-200'
              : 'bg-[#1A1D28] hover:bg-emerald-500/15 border-white/10 hover:border-emerald-500/50 text-white'
          }`}
        >
          <CheckCircle2 className="w-6 h-6 text-emerald-400" />
          <span>VERDADERO · Ճիշտ է</span>
        </button>

        <button
          type="button"
          onClick={() => handlePick(false)}
          className={`flex items-center justify-center gap-3 py-5 rounded-xl border-2 text-lg font-extrabold cursor-pointer transition-all ${
            picked === false
              ? !item.isTrue
                ? 'bg-emerald-500/25 border-emerald-400 text-emerald-200'
                : 'bg-amber-500/20 border-amber-400 text-amber-200'
              : 'bg-[#1A1D28] hover:bg-orange-500/15 border-white/10 hover:border-orange-500/50 text-white'
          }`}
        >
          <XCircle className="w-6 h-6 text-orange-400" />
          <span>FALSO · Սուտ է</span>
        </button>
      </div>

      {showAnswer && (
        <div className="p-4 rounded-xl bg-[#1B1F2B] border border-emerald-500/35 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-bold text-emerald-300">
              {picked === item.isTrue ? randomEncouragement().es : '¡Buen intento! Mira la explicación:'}
            </p>
            <button
              type="button"
              disabled={explained}
              onClick={() => {
                soundEngine.playFanfare();
                setExplained(true);
                onAwardPoints(state.mode === 'equipo' ? 'equipo' : state.activeTurn, 10, '¡Explicación oral en Verdad o Mentira!', 'Բանավոր բացատրություն');
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                explained
                  ? 'bg-amber-500/10 text-amber-400/60'
                  : 'bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 border border-amber-500/40'
              }`}
            >
              {explained ? 'Explicado (+10)' : 'Expliqué por qué (+10 extra)'}
            </button>
          </div>
          <p className="text-base font-semibold text-white">
            <EsText text={item.explanationEs} hy={item.explanationHy} />
          </p>
          <p className="text-xs text-amber-200">{item.explanationHy}</p>
        </div>
      )}

      <ProgressiveSupportBox
        hintStep={hintStep}
        hintEs={item.hintEs}
        hintHy={item.hintHy}
        choicesEs={['Verdadero', 'Falso']}
        answerEs={item.explanationEs}
        answerHy={item.explanationHy}
        showTranslation={showTranslation}
      />

      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => onFinishRound(15, 0)}
          className="text-xs font-semibold text-amber-300 hover:text-amber-200 cursor-pointer"
        >
          Ir a Hablamos Juntos →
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
        onListen={() => soundEngine.speakSpanish(item.statementEs)}
        onHowToPlay={onOpenRules}
        onNext={() => {
          soundEngine.playClick();
          handleNext();
        }}
        onSwapRoles={onSwapRoles}
      />
    </div>
  );
};

// ================= GAME 9: CARRERA DE CAMPEONES =================
export const GameCarreraCampeones: React.FC<GameComponentProps> = ({
  state,
  onAwardPoints,
  onSwapRoles,
  onFinishRound,
  onOpenRules,
}) => {
  const [trackIdx, setTrackIdx] = useState(0);
  const [razCar, setRazCar] = useState(RACE_CARS[0]);
  const [profCar, setProfCar] = useState(RACE_CARS[1]);
  const [razNum, setRazNum] = useState('7');
  const [profNum, setProfNum] = useState('10');
  const [razPos, setRazPos] = useState(0);
  const [profPos, setProfPos] = useState(0);
  const [chalIdx, setChalIdx] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [showTranslation, setShowTranslation] = useState(false);
  const [hintStep, setHintStep] = useState(0);
  const [raceLog, setRaceLog] = useState<{ es: string; hy: string }>(RACE_EXPRESSIONS[0]);
  const [winner, setWinner] = useState<'raz' | 'profesora' | null>(null);

  const track = RACE_TRACKS[trackIdx];
  const challenge = RACE_CHALLENGES[chalIdx % RACE_CHALLENGES.length];

  const advanceCar = (driver: 'raz' | 'profesora') => {
    if (winner) return;
    soundEngine.playEngineRev();
    const cur = driver === 'raz' ? razPos : profPos;
    let next = cur + 1;
    let msg = RACE_EXPRESSIONS[1];

    if (track.boosts.includes(next)) {
      next = Math.min(track.length, next + 2);
      msg = RACE_EXPRESSIONS[2];
      soundEngine.playFanfare();
    } else if (track.obstacles.includes(next)) {
      msg = RACE_EXPRESSIONS[3];
    } else if (next >= track.length - 1) {
      msg = RACE_EXPRESSIONS[5];
    }

    if (driver === 'raz') setRazPos(Math.min(track.length, next));
    else setProfPos(Math.min(track.length, next));

    setRaceLog(msg);
    onAwardPoints(
      state.mode === 'equipo' ? 'equipo' : driver,
      15,
      `¡${driver === 'raz' ? 'RAZ 7' : 'PROFESORA'} avanza en la pista!`,
      'Առաջ շարժվեց մրցուղում։'
    );
    soundEngine.speakSpanish(msg.es);

    if (next >= track.length) {
      setWinner(driver);
      soundEngine.playGoal();
      onAwardPoints(state.mode === 'equipo' ? 'equipo' : driver, 40, '¡Victoria en Carrera de Campeones!', 'Հաղթանակ մրցավազքում։');
    } else {
      setChalIdx((i) => (i + 1) % RACE_CHALLENGES.length);
      setShowAnswer(false);
      setHintStep(0);
      if (state.mode === 'vs-profesora') onSwapRoles();
    }
  };

  const resetRace = (newTrackIdx = trackIdx) => {
    setTrackIdx(newTrackIdx);
    setRazPos(0);
    setProfPos(0);
    setWinner(null);
    setRaceLog(RACE_EXPRESSIONS[0]);
    setShowAnswer(false);
    setHintStep(0);
  };

  return (
    <div className="space-y-5">
      {/* Circuit & Car Selector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 bg-[#14161D] border border-white/10 rounded-2xl p-4">
        <div className="lg:col-span-5 space-y-2">
          <p className="text-xs font-semibold text-amber-400">Elige circuito:</p>
          <div className="flex flex-wrap gap-1.5">
            {RACE_TRACKS.map((tr, i) => (
              <button
                key={tr.id}
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  resetRace(i);
                }}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                  i === trackIdx ? 'bg-orange-500 text-black' : 'bg-[#1D202C] text-zinc-300 hover:bg-[#272B3B]'
                }`}
              >
                {tr.nameEs}
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="p-3 rounded-xl bg-[#1A1D28] border border-white/5 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-orange-400">Coche RAZ 7</span>
              <input
                type="text"
                maxLength={2}
                value={razNum}
                onChange={(e) => setRazNum(e.target.value)}
                className="w-10 text-center font-mono text-xs font-bold bg-[#0D0F14] border border-white/15 rounded px-1 py-0.5 text-amber-300"
                title="Número de coche"
              />
            </div>
            <select
              value={razCar.id}
              onChange={(e) => setRazCar(RACE_CARS.find((c) => c.id === e.target.value) || RACE_CARS[0])}
              className="w-full px-2.5 py-1.5 rounded-lg bg-[#0D0F14] border border-white/15 text-xs text-white"
            >
              {RACE_CARS.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} ({c.colorEs})
                </option>
              ))}
            </select>
          </div>

          <div className="p-3 rounded-xl bg-[#1A1D28] border border-white/5 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-amber-400">Coche PROFESORA</span>
              <input
                type="text"
                maxLength={2}
                value={profNum}
                onChange={(e) => setProfNum(e.target.value)}
                className="w-10 text-center font-mono text-xs font-bold bg-[#0D0F14] border border-white/15 rounded px-1 py-0.5 text-amber-300"
                title="Número de coche"
              />
            </div>
            <select
              value={profCar.id}
              onChange={(e) => setProfCar(RACE_CARS.find((c) => c.id === e.target.value) || RACE_CARS[1])}
              className="w-full px-2.5 py-1.5 rounded-lg bg-[#0D0F14] border border-white/15 text-xs text-white"
            >
              {RACE_CARS.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} ({c.colorEs})
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Visual Racetrack */}
      <div className="bg-[#14161D] border border-white/10 rounded-2xl p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-lg font-bold text-white">
              {track.nameEs} · {track.nameHy}
            </h3>
            <p className="text-xs text-amber-300">
              <EsText text={raceLog.es} hy={raceLog.hy} />
            </p>
          </div>
          <div className="flex items-center gap-3 text-xs text-zinc-400">
            <span className="inline-flex items-center gap-1 text-amber-300">
              <Zap className="w-3.5 h-3.5" /> Turbo (+2)
            </span>
            <span className="inline-flex items-center gap-1 text-white">
              <Flag className="w-3.5 h-3.5" /> Meta ({track.length})
            </span>
          </div>
        </div>

        {/* Two Lanes */}
        {[
          { id: 'raz' as const, label: `RAZ #${razNum}`, car: razCar, pos: razPos },
          { id: 'profesora' as const, label: `PROF #${profNum}`, car: profCar, pos: profPos },
        ].map((lane) => (
          <div key={lane.id} className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-white">
                {lane.label} · {lane.car.name} ({lane.car.colorEs})
              </span>
              <span className="font-mono text-amber-300 tabular-nums">
                {lane.pos} / {track.length}
              </span>
            </div>
            <div className="relative h-12 rounded-xl bg-[#0D0F14] border border-white/10 overflow-hidden flex items-center px-2">
              {/* Road dashes & tile markers */}
              <div className="absolute inset-0 grid" style={{ gridTemplateColumns: `repeat(${track.length}, 1fr)` }}>
                {Array.from({ length: track.length }).map((_, step) => {
                  const tile = step + 1;
                  const isBoost = track.boosts.includes(tile);
                  const isObs = track.obstacles.includes(tile);
                  return (
                    <div
                      key={step}
                      className={`border-r border-white/5 flex items-center justify-center text-[10px] font-mono ${
                        isBoost ? 'bg-amber-500/10 text-amber-400' : isObs ? 'bg-red-500/10 text-red-400' : 'text-zinc-600'
                      }`}
                    >
                      {tile === track.length ? '🏁' : isBoost ? '⚡' : isObs ? '⚠️' : tile}
                    </div>
                  );
                })}
              </div>
              {/* Car Sprite */}
              <div
                style={{
                  left: `calc(${(lane.pos / track.length) * 90}% + 4px)`,
                  transition: 'left 450ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
                className="relative z-10 flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-extrabold text-black shadow-lg"
              >
                <span
                  style={{ backgroundColor: lane.car.hex }}
                  className="px-2.5 py-1 rounded-md text-white font-mono shadow border border-white/30"
                >
                  🏎️ #{lane.id === 'raz' ? razNum : profNum}
                </span>
              </div>
            </div>
          </div>
        ))}

        {winner && (
          <div className="p-4 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-lg font-extrabold text-emerald-300">
                🏆 ¡{winner === 'raz' ? 'RAZ 7' : 'PROFESORA'} GANA LA CARRERA!
              </p>
              <p className="text-xs text-zinc-200">Հաղթանակ չեմպիոնների մրցավազքում։</p>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => resetRace()}
                className="px-4 py-2 rounded-lg bg-orange-500 text-black font-bold text-xs cursor-pointer"
              >
                Nueva carrera
              </button>
              <button
                type="button"
                onClick={() => onFinishRound(winner === 'raz' ? 40 : 10, winner === 'profesora' ? 40 : 10)}
                className="px-4 py-2 rounded-lg bg-amber-400 text-black font-bold text-xs cursor-pointer"
              >
                Hablamos juntos
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Active Driving Challenge */}
      <div className="bg-[#14161D] border border-white/10 rounded-2xl p-6 space-y-5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-orange-400">
            Reto para acelerar · {challenge.typeEs} ({challenge.typeHy})
          </span>
        </div>

        <div className="p-5 rounded-xl bg-[#1A1D28] border border-white/10 space-y-2">
          <p className="text-xl font-bold text-white">
            <EsText text={challenge.promptEs} hy={challenge.promptHy} />
          </p>
          {showTranslation && <p className="text-sm text-amber-300">{challenge.promptHy}</p>}
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => advanceCar('raz')}
            className="px-5 py-3 rounded-xl bg-orange-500 hover:bg-orange-400 text-black font-bold text-sm cursor-pointer"
          >
            ¡Acelerar RAZ 7! 🏎️
          </button>
          <button
            type="button"
            onClick={() => advanceCar('profesora')}
            className="px-5 py-3 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-200 font-bold text-sm cursor-pointer"
          >
            ¡Acelerar PROFESORA! 🏎️
          </button>
        </div>

        {showAnswer && (
          <div className="p-4 rounded-xl bg-[#1B1F2B] border border-emerald-500/35">
            <p className="text-xs text-emerald-400 font-semibold">Respuesta:</p>
            <p className="text-base font-bold text-white">
              <EsText text={challenge.answerEs} hy={challenge.answerHy} />
            </p>
            <p className="text-xs text-zinc-300">{challenge.answerHy}</p>
          </div>
        )}

        <ProgressiveSupportBox
          hintStep={hintStep}
          hintEs={challenge.hintEs}
          hintHy={challenge.hintHy}
          choicesEs={challenge.choicesEs}
          answerEs={challenge.answerEs}
          answerHy={challenge.answerHy}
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
          onListen={() => soundEngine.speakSpanish(challenge.promptEs)}
          onHowToPlay={onOpenRules}
          onNext={() => {
            soundEngine.playClick();
            setChalIdx((i) => (i + 1) % RACE_CHALLENGES.length);
            setShowAnswer(false);
            setHintStep(0);
          }}
          onSwapRoles={onSwapRoles}
        />
      </div>
    </div>
  );
};
