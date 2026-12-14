import React, { useState, useEffect, useCallback } from 'react';
import {
  Trophy,
  Volume2,
  VolumeX,
  Music,
  Shuffle,
  Play,
  HelpCircle,
  Bookmark,
  Eye,
  EyeOff,
  Check,
  Award,
  Sparkles,
  Users,
  Swords,
  Cpu,
  Flame,
  Plus,
  Trash2,
  ChevronRight,
  RotateCcw,
  Timer,
} from 'lucide-react';
import {
  ACHIEVEMENTS_CATALOG,
  AppSettings,
  AppState,
  ASSETS,
  CustomQuestion,
  CustomSecret,
  DEFAULT_APP_STATE,
  GameComponentProps,
  GameId,
  GameMeta,
  GameMode,
  GAMES_CATALOG,
  MatchRecord,
  PlayerId,
} from './types';
import {
  EsText,
  GameArenaHeader,
  HablamosJuntosModal,
  RulesModal,
  SupportToolbox,
  TranslationProvider,
} from './uiShared';
import { soundEngine } from './sound';
import { randomEncouragement } from './dataSpecialGames';
import {
  GameAdivinaNumero,
  GameBatallaMatematica,
  GameContinuaSecuencia,
  GameContrarrelojNumeros,
  GameNumeroMisterioso,
} from './GamesNumbers';
import {
  GameCarreraCampeones,
  GameCopaFutbol,
  GameQuienSoy,
  GameRuletaSuerte,
  GameVerdadMentira,
} from './GamesArena';
import {
  GameElDetective,
  GameMemoryBattle,
  GamePalabrasProhibidas,
  GamePrecioJusto,
  GamePreguntasRapidas,
} from './GamesWords';
import {
  GameEncuentraDiferencias,
  GameEscapeRoom,
  GameGranFinal,
  GameQuePrefieres,
  GameReyGramatica,
  GameTresPistas,
} from './GamesSpecial';
import { TeacherPanel } from './TeacherPanel';

const STORAGE_KEY = 'raz7_champions_v1';

type AppView = 'lobby' | 'game' | 'copa' | 'repaso' | 'profesora';
type CategoryFilter = 'todos' | 'numeros' | 'arena' | 'palabras' | 'especial';

function loadInitialState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_APP_STATE;
    const parsed = JSON.parse(raw) as Partial<AppState>;
    return {
      ...DEFAULT_APP_STATE,
      ...parsed,
      raz: { ...DEFAULT_APP_STATE.raz, ...(parsed.raz || {}), avatar: ASSETS.razAvatar },
      profesora: {
        ...DEFAULT_APP_STATE.profesora,
        ...(parsed.profesora || {}),
        avatar: ASSETS.profAvatar,
      },
      settings: { ...DEFAULT_APP_STATE.settings, ...(parsed.settings || {}) },
      championship: { ...DEFAULT_APP_STATE.championship, ...(parsed.championship || {}) },
    };
  } catch {
    return DEFAULT_APP_STATE;
  }
}

interface ToastMessage {
  id: number;
  titleEs: string;
  subtitleHy: string;
}

export default function App() {
  const [state, setState] = useState<AppState>(loadInitialState);
  const [view, setView] = useState<AppView>('lobby');
  const [activeGameId, setActiveGameId] = useState<GameId>('adivina-numero');
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('todos');
  const [rulesModalGame, setRulesModalGame] = useState<GameMeta | null>(null);
  const [hablamosOpen, setHablamosOpen] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  // Review view state
  const [hideReviewHy, setHideReviewHy] = useState(false);
  const [quickWordEs, setQuickWordEs] = useState('');
  const [quickWordHy, setQuickWordHy] = useState('');

  // Custom teacher questions drawer inside an active game
  const [customOpenIds, setCustomOpenIds] = useState<string[]>([]);

  // Persist to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  // Sync Web Audio & Speech settings
  useEffect(() => {
    soundEngine.setConfig(
      state.settings.soundEnabled,
      state.settings.musicEnabled,
      state.settings.speechRate
    );
  }, [state.settings.soundEnabled, state.settings.musicEnabled, state.settings.speechRate]);

  const showToast = useCallback((titleEs: string, subtitleHy: string) => {
    const id = Date.now();
    setToast({ id, titleEs, subtitleHy });
    window.setTimeout(() => {
      setToast((curr) => (curr && curr.id === id ? null : curr));
    }, 3400);
  }, []);

  const activeGameMeta =
    GAMES_CATALOG.find((g) => g.id === activeGameId) || GAMES_CATALOG[0];

  // ================= STATE MUTATORS =================

  const handleSaveReviewWord = useCallback((es: string, hy: string) => {
    const cleanEs = es.trim();
    const cleanHy = hy.trim();
    if (!cleanEs || !cleanHy) return;
    setState((prev) => {
      if (prev.reviewWords.some((w) => w.es.toLowerCase() === cleanEs.toLowerCase())) {
        return prev;
      }
      return {
        ...prev,
        reviewWords: [
          {
            id: `rw-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            es: cleanEs,
            hy: cleanHy,
            addedAt: new Date().toISOString(),
          },
          ...prev.reviewWords,
        ],
      };
    });
  }, []);

  const handleDeleteReviewWord = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      reviewWords: prev.reviewWords.filter((w) => w.id !== id),
    }));
  }, []);

  const handleUpdateSettings = useCallback((patch: Partial<AppSettings>) => {
    setState((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...patch },
    }));
  }, []);

  const handleSetMode = useCallback((mode: GameMode) => {
    setState((prev) => ({
      ...prev,
      mode,
      championship:
        mode === 'copa' ? { ...prev.championship, active: true } : prev.championship,
    }));
  }, []);

  const handleSwapRoles = useCallback(() => {
    soundEngine.playClick();
    setState((prev) => {
      const nextTurn: PlayerId = prev.activeTurn === 'raz' ? 'profesora' : 'raz';
      return { ...prev, activeTurn: nextTurn };
    });
    showToast('¡Cambio de papeles!', 'Դերերը փոխվեցին։');
  }, [showToast]);

  const handleAwardPoints = useCallback(
    (player: PlayerId | 'equipo', points: number, reasonEs: string, reasonHy?: string) => {
      if (points === 0) return;
      const cheer = randomEncouragement();
      setState((prev) => {
        if (player === 'equipo' || prev.mode === 'equipo') {
          return {
            ...prev,
            teamScore: Math.max(0, prev.teamScore + points),
          };
        }
        const profile = prev[player];
        const nextScore = Math.max(0, profile.score + points);
        const nextStreak = points > 0 ? profile.streak + 1 : 0;
        const unlocked = new Set(profile.achievements);
        if (nextScore >= 10) unlocked.add('primer_punto');
        if (nextStreak >= 3) unlocked.add('racha_campeon');
        if (nextScore >= 100) unlocked.add('genio_numeros');
        if (activeGameId === 'copa-futbol') unlocked.add('rey_estadio');
        if (activeGameId === 'el-detective') unlocked.add('detective_pro');
        if (activeGameId === 'escape-room') unlocked.add('escape_master');

        const cupUpdate = prev.championship.active
          ? {
              ...prev.championship,
              razCupPoints:
                player === 'raz'
                  ? Math.max(0, prev.championship.razCupPoints + points)
                  : prev.championship.razCupPoints,
              profCupPoints:
                player === 'profesora'
                  ? Math.max(0, prev.championship.profCupPoints + points)
                  : prev.championship.profCupPoints,
            }
          : prev.championship;

        return {
          ...prev,
          [player]: {
            ...profile,
            score: nextScore,
            streak: nextStreak,
            achievements: Array.from(unlocked),
          },
          championship: cupUpdate,
        };
      });

      const who =
        player === 'equipo'
          ? 'EQUIPO'
          : player === 'raz'
          ? 'RAZ 7'
          : state.mode === 'vs-ordenador'
          ? 'ORDENADOR'
          : 'PROFESORA';
      showToast(
        `${points > 0 ? `+${points}` : points} pts · ${who} · ${cheer.es}`,
        reasonHy ? `${reasonEs} — ${reasonHy}` : `${reasonEs} · ${cheer.hy}`
      );
    },
    [activeGameId, showToast, state.mode]
  );

  const handleAdjustScore = useCallback(
    (target: PlayerId | 'equipo', delta: number, isOral = false) => {
      soundEngine.playCorrect();
      setState((prev) => {
        if (target === 'equipo') {
          return { ...prev, teamScore: Math.max(0, prev.teamScore + delta) };
        }
        const profile = prev[target];
        const nextOral = isOral ? profile.oralBonuses + 1 : profile.oralBonuses;
        const unlocked = new Set(profile.achievements);
        if (nextOral >= 3) unlocked.add('maestro_orador');
        return {
          ...prev,
          [target]: {
            ...profile,
            score: Math.max(0, profile.score + delta),
            oralBonuses: nextOral,
            achievements: Array.from(unlocked),
          },
        };
      });
      const who = target === 'equipo' ? 'EQUIPO' : target === 'raz' ? 'RAZ 7' : 'PROFESORA';
      showToast(
        `${delta > 0 ? `+${delta}` : delta} pts a ${who}`,
        isOral ? 'Հիանալի բանավոր խոսք իսպաներենով։' : 'Հաշվատախտակը թարմացվեց։'
      );
    },
    [showToast]
  );

  const handleFinishRound = useCallback(
    (razEarned: number, profEarned: number) => {
      soundEngine.playFanfare();
      soundEngine.playApplause();
      setState((prev) => {
        const winner: MatchRecord['winner'] =
          prev.mode === 'equipo'
            ? 'equipo'
            : razEarned > profEarned
            ? 'raz'
            : profEarned > razEarned
            ? 'profesora'
            : 'empate';

        const record: MatchRecord = {
          id: `m-${Date.now()}`,
          date: new Date().toISOString(),
          gameId: activeGameId,
          gameTitle: activeGameMeta.title,
          mode: prev.mode,
          razPoints: razEarned,
          profPoints: profEarned,
          winner,
        };

        const razUnlocked = new Set(prev.raz.achievements);
        const profUnlocked = new Set(prev.profesora.achievements);

        let nextCup = prev.championship;
        if (prev.championship.active) {
          const completed = prev.championship.completedGames.includes(activeGameId)
            ? prev.championship.completedGames
            : [...prev.championship.completedGames, activeGameId];
          const allDone = prev.championship.playlist.every((id) => completed.includes(id));
          if (allDone) {
            razUnlocked.add('campeon_copa');
            profUnlocked.add('campeon_copa');
          }
          nextCup = {
            ...prev.championship,
            completedGames: completed,
            currentIndex: Math.min(
              prev.championship.playlist.length - 1,
              completed.length
            ),
          };
        }

        return {
          ...prev,
          raz: {
            ...prev.raz,
            wins: winner === 'raz' || winner === 'equipo' ? prev.raz.wins + 1 : prev.raz.wins,
            achievements: Array.from(razUnlocked),
          },
          profesora: {
            ...prev.profesora,
            wins:
              winner === 'profesora' || winner === 'equipo'
                ? prev.profesora.wins + 1
                : prev.profesora.wins,
            achievements: Array.from(profUnlocked),
          },
          history: [record, ...prev.history].slice(0, 40),
          championship: nextCup,
        };
      });

      setHablamosOpen(true);
    },
    [activeGameId, activeGameMeta.title]
  );

  const handleLaunchGame = useCallback((gameId: GameId) => {
    soundEngine.playClick();
    setActiveGameId(gameId);
    setView('game');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleLaunchRandomGame = useCallback(() => {
    const others = GAMES_CATALOG.filter((g) => g.id !== activeGameId);
    const pick = others[Math.floor(Math.random() * others.length)] || GAMES_CATALOG[0];
    soundEngine.playFanfare();
    setActiveGameId(pick.id);
    setView('game');
    showToast(`¡Juego elegido: ${pick.title}!`, pick.titleHy);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeGameId, showToast]);

  const handleStartChampionship = useCallback(() => {
    soundEngine.playFanfare();
    const firstGame = state.championship.playlist[0] || 'adivina-numero';
    setState((prev) => ({
      ...prev,
      mode: 'copa',
      championship: {
        ...prev.championship,
        active: true,
        currentIndex: 0,
        razCupPoints: 0,
        profCupPoints: 0,
        completedGames: [],
      },
    }));
    setActiveGameId(firstGame);
    setView('copa');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [state.championship.playlist]);

  const handleAddCustomQuestion = useCallback((q: Omit<CustomQuestion, 'id'>) => {
    setState((prev) => ({
      ...prev,
      customQuestions: [
        { ...q, id: `cq-${Date.now()}` },
        ...prev.customQuestions,
      ],
    }));
  }, []);

  const handleDeleteCustomQuestion = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      customQuestions: prev.customQuestions.filter((q) => q.id !== id),
    }));
  }, []);

  const handleAddCustomSecret = useCallback((s: Omit<CustomSecret, 'id'>) => {
    setState((prev) => ({
      ...prev,
      customSecrets: [{ ...s, id: `cs-${Date.now()}` }, ...prev.customSecrets],
    }));
  }, []);

  const handleDeleteCustomSecret = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      customSecrets: prev.customSecrets.filter((s) => s.id !== id),
    }));
  }, []);

  const handleResetScores = useCallback(() => {
    soundEngine.playClick();
    setState((prev) => ({
      ...prev,
      teamScore: 0,
      raz: { ...prev.raz, score: 0, streak: 0 },
      profesora: { ...prev.profesora, score: 0, streak: 0 },
      championship: {
        ...prev.championship,
        razCupPoints: 0,
        profCupPoints: 0,
        completedGames: [],
        currentIndex: 0,
      },
    }));
    showToast('Marcadores reiniciados', 'Հաշվատախտակը զրոյացվեց։');
  }, [showToast]);

  const handleResetAll = useCallback(() => {
    soundEngine.playClick();
    setState(DEFAULT_APP_STATE);
    localStorage.removeItem(STORAGE_KEY);
    showToast('Progreso reiniciado', 'Ամբողջ առաջընթացը զրոյացվեց։');
  }, [showToast]);

  // ================= ACTIVE GAME ROUTER =================

  const gameProps: GameComponentProps = {
    state,
    gameMeta: activeGameMeta,
    onAwardPoints: handleAwardPoints,
    onSwapRoles: handleSwapRoles,
    onFinishRound: handleFinishRound,
    onOpenHablamos: () => setHablamosOpen(true),
    onOpenRules: () => setRulesModalGame(activeGameMeta),
    onBackToLobby: () => setView('lobby'),
    onAddCustomSecret: handleAddCustomSecret,
  };

  const renderActiveGame = () => {
    switch (activeGameId) {
      case 'adivina-numero':
        return <GameAdivinaNumero {...gameProps} />;
      case 'batalla-matematica':
        return <GameBatallaMatematica {...gameProps} />;
      case 'numero-misterioso':
        return <GameNumeroMisterioso {...gameProps} />;
      case 'continua-secuencia':
        return <GameContinuaSecuencia {...gameProps} />;
      case 'copa-futbol':
        return <GameCopaFutbol {...gameProps} />;
      case 'ruleta-suerte':
        return <GameRuletaSuerte {...gameProps} />;
      case 'quien-soy':
        return <GameQuienSoy {...gameProps} />;
      case 'verdad-mentira':
        return <GameVerdadMentira {...gameProps} />;
      case 'carrera-campeones':
        return <GameCarreraCampeones {...gameProps} />;
      case 'memory-battle':
        return <GameMemoryBattle {...gameProps} />;
      case 'precio-justo':
        return <GamePrecioJusto {...gameProps} />;
      case 'el-detective':
        return <GameElDetective {...gameProps} />;
      case 'palabras-prohibidas':
        return <GamePalabrasProhibidas {...gameProps} />;
      case 'preguntas-rapidas':
        return <GamePreguntasRapidas {...gameProps} />;
      case 'encuentra-diferencias':
        return <GameEncuentraDiferencias {...gameProps} />;
      case 'tres-pistas':
        return <GameTresPistas {...gameProps} />;
      case 'rey-gramatica':
        return <GameReyGramatica {...gameProps} />;
      case 'escape-room':
        return <GameEscapeRoom {...gameProps} />;
      case 'que-prefieres':
        return <GameQuePrefieres {...gameProps} />;
      case 'gran-final':
        return <GameGranFinal {...gameProps} />;
      case 'contrarreloj-numeros':
        return <GameContrarrelojNumeros {...gameProps} />;
      default:
        return <GameAdivinaNumero {...gameProps} />;
    }
  };

  const filteredGames =
    categoryFilter === 'todos'
      ? GAMES_CATALOG
      : GAMES_CATALOG.filter((g) => g.category === categoryFilter);

  const cupNextGameId = state.championship.playlist.find(
    (id) => !state.championship.completedGames.includes(id)
  );
  const cupFinished =
    state.championship.playlist.length > 0 && !cupNextGameId;

  const relevantCustomQuestions = state.customQuestions.filter(
    (q) => q.gameId === activeGameId || q.gameId === 'general'
  );

  return (
    <TranslationProvider onSaveReviewWord={handleSaveReviewWord}>
      <div className="min-h-screen bg-[#0B0C10] text-zinc-100 flex flex-col">
        {/* ================= TOP BAR (STRICT 3-ZONE CONTRACT) ================= */}
        <header className="sticky top-0 z-40 h-16 bg-[#0B0C10]/95 backdrop-blur-md border-b border-white/10">
          <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-4">
            {/* Zone 1: Brand Mark */}
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setView('lobby');
              }}
              className="flex items-center gap-2.5 shrink-0 whitespace-nowrap cursor-pointer group"
            >
              <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-500 to-amber-400 flex items-center justify-center text-black shadow-md">
                <Trophy className="w-4 h-4" />
              </span>
              <span className="font-display text-2xl font-extrabold tracking-wide text-white group-hover:text-orange-400 transition-colors">
                RAZ 7
              </span>
            </button>

            {/* Zone 2: Primary Navigation (4 single-line links) */}
            <nav className="flex items-center gap-5 sm:gap-7 overflow-x-auto no-scrollbar">
              {(
                [
                  { id: 'lobby', label: 'Juegos' },
                  { id: 'copa', label: 'Copa' },
                  { id: 'repaso', label: 'Repaso' },
                  { id: 'profesora', label: 'Profesora' },
                ] as { id: AppView; label: string }[]
              ).map((nav) => {
                const isActive =
                  view === nav.id || (view === 'game' && nav.id === 'lobby');
                return (
                  <button
                    key={nav.id}
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setView(nav.id);
                    }}
                    className={`relative py-1 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      isActive
                        ? 'text-white'
                        : 'text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    {nav.label}
                    {isActive && (
                      <span className="absolute left-0 right-0 -bottom-[19px] h-[2px] bg-orange-500" />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Zone 3: Single Primary Action */}
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                if (view === 'game' || view === 'profesora') {
                  setView('lobby');
                } else {
                  setView('profesora');
                }
              }}
              className="px-4 py-2 rounded-lg bg-orange-500 hover:bg-orange-400 text-black text-sm font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              {view === 'game' || view === 'profesora'
                ? 'Volver al estadio'
                : 'Modo Profesora'}
            </button>
          </div>
        </header>

        {/* ================= STUDIO UTILITY STRIP (AUDIO & TRANSLATION HINT) ================= */}
        <div className="border-b border-white/5 bg-[#101218]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="text-zinc-400">
              <EsText
                text="Haz clic en cualquier palabra o frase en español para ver su traducción al armenio oriental."
                hy="Սեղմիր ցանկացած իսպաներեն բառի կամ նախադասության վրա՝ արևելահայերեն թարգմանությունը տեսնելու համար։"
                wordLevel={false}
              />
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleLaunchRandomGame}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#191C26] hover:bg-[#232837] border border-white/10 text-zinc-200 font-medium cursor-pointer whitespace-nowrap"
              >
                <Shuffle className="w-3.5 h-3.5 text-amber-400" />
                <span>Reto aleatorio</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  handleUpdateSettings({ soundEnabled: !state.settings.soundEnabled })
                }
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border font-medium cursor-pointer whitespace-nowrap ${
                  state.settings.soundEnabled
                    ? 'bg-[#191C26] border-white/10 text-zinc-200'
                    : 'bg-[#191C26] border-white/5 text-zinc-500'
                }`}
                title="Activar o desactivar efectos de sonido"
              >
                {state.settings.soundEnabled ? (
                  <Volume2 className="w-3.5 h-3.5 text-orange-400" />
                ) : (
                  <VolumeX className="w-3.5 h-3.5" />
                )}
                <span>Sonido</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  handleUpdateSettings({ musicEnabled: !state.settings.musicEnabled })
                }
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border font-medium cursor-pointer whitespace-nowrap ${
                  state.settings.musicEnabled
                    ? 'bg-amber-500/15 border-amber-500/40 text-amber-200'
                    : 'bg-[#191C26] border-white/10 text-zinc-400'
                }`}
                title="Activar o desactivar música de fondo"
              >
                <Music className="w-3.5 h-3.5" />
                <span>Música</span>
              </button>
            </div>
          </div>
        </div>

        {/* ================= MAIN STAGE ================= */}
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
          {/* VIEW 1: CHAMPIONSHIP LOBBY */}
          {view === 'lobby' && (
            <div className="space-y-8">
              {/* HERO BROADCAST ARENA */}
              <section className="relative rounded-2xl overflow-hidden border border-amber-500/25 bg-[#12141B]">
                <img
                  src={ASSETS.arenaBackdrop}
                  alt="Estadio televisivo RAZ 7"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover opacity-40"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0B0C10]/95 via-[#0B0C10]/80 to-[#0B0C10]/70" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0C10] via-transparent to-transparent" />

                <div className="relative z-10 p-6 sm:p-8 lg:p-10 space-y-6">
                  {/* Headline & Motto */}
                  <div className="max-w-3xl space-y-2">
                    <p className="text-xs sm:text-sm font-semibold text-amber-400 tracking-wide">
                      <EsText
                        text="ESPAÑOL A1 · ARENA DE JUEGOS · CAMPEONATO EN DIRECTO"
                        hy="ԻՍՊԱՆԵՐԵՆ A1 · ԽԱՂԵՐԻ ԱՐԵՆԱ · ՈՒՂԻՂ ԱՌԱՋՆՈՒԹՅՈՒՆ"
                        wordLevel={false}
                      />
                    </p>
                    <h1 className="font-display text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-[0.95]">
                      RAZ 7 —{' '}
                      <span className="text-orange-500">LA BATALLA DE LOS CAMPEONES</span>
                    </h1>
                    <p className="text-base sm:text-lg font-medium text-amber-200/95 pt-1">
                      <EsText
                        text="Juega, piensa, habla y gana."
                        hy="Խաղա՛, մտածի՛ր, խոսի՛ր և հաղթի՛ր։"
                        wordLevel={false}
                      />
                    </p>
                  </div>

                  {/* RAZ 7 VS PROFESORA LIVE SCOREBOARD */}
                  <div className="grid grid-cols-1 lg:grid-cols-11 gap-4 items-stretch">
                    {/* RAZ 7 Profile Card */}
                    <div
                      className={`lg:col-span-5 rounded-xl p-4 border backdrop-blur-md transition-colors ${
                        state.activeTurn === 'raz' && state.mode !== 'equipo'
                          ? 'bg-[#161923]/95 border-orange-500/60'
                          : 'bg-[#14161D]/90 border-white/10'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3.5 min-w-0">
                          <img
                            src={state.raz.avatar}
                            alt="RAZ 7"
                            referrerPolicy="no-referrer"
                            className="w-16 h-16 rounded-xl object-cover border-2 border-orange-500/60 shrink-0"
                          />
                          <div className="min-w-0">
                            <div className="text-xs text-orange-400 font-semibold">
                              {state.activeTurn === 'raz' && state.mode !== 'equipo'
                                ? 'Turno activo'
                                : 'Jugador 1'}
                            </div>
                            <h2 className="font-display text-2xl font-extrabold text-white leading-tight truncate">
                              {state.raz.name}
                            </h2>
                            <p className="text-xs text-zinc-400 truncate">
                              <EsText text={state.raz.roleEs} hy={state.raz.roleHy} wordLevel={false} />
                            </p>
                          </div>
                        </div>

                        <div className="text-right shrink-0">
                          <div className="font-mono tabular-nums text-4xl font-extrabold text-orange-400 leading-none">
                            {state.mode === 'equipo' ? state.teamScore : state.raz.score}
                          </div>
                          <div className="text-xs text-zinc-400 mt-1">
                            {state.raz.wins} victorias · {state.raz.achievements.length} medallas
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* VS Center Divider */}
                    <div className="lg:col-span-1 flex lg:flex-col items-center justify-center gap-2 py-1">
                      <span className="font-display text-2xl font-extrabold text-amber-400">
                        {state.mode === 'equipo' ? '+' : 'VS'}
                      </span>
                      <button
                        type="button"
                        onClick={handleSwapRoles}
                        className="text-xs text-zinc-300 hover:text-orange-300 underline underline-offset-2 cursor-pointer whitespace-nowrap"
                      >
                        Cambiar turno
                      </button>
                    </div>

                    {/* PROFESORA Profile Card */}
                    <div
                      className={`lg:col-span-5 rounded-xl p-4 border backdrop-blur-md transition-colors ${
                        state.activeTurn === 'profesora' && state.mode !== 'equipo'
                          ? 'bg-[#161923]/95 border-amber-500/60'
                          : 'bg-[#14161D]/90 border-white/10'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3.5 min-w-0">
                          <img
                            src={state.profesora.avatar}
                            alt="Profesora"
                            referrerPolicy="no-referrer"
                            className="w-16 h-16 rounded-xl object-cover border-2 border-amber-500/60 shrink-0"
                          />
                          <div className="min-w-0">
                            <div className="text-xs text-amber-400 font-semibold">
                              {state.activeTurn === 'profesora' && state.mode !== 'equipo'
                                ? 'Turno activo'
                                : state.mode === 'vs-ordenador'
                                ? 'Rival virtual'
                                : 'Jugadora 2'}
                            </div>
                            <h2 className="font-display text-2xl font-extrabold text-white leading-tight truncate">
                              {state.mode === 'vs-ordenador' ? 'ORDENADOR' : state.profesora.name}
                            </h2>
                            <p className="text-xs text-zinc-400 truncate">
                              <EsText
                                text={
                                  state.mode === 'vs-ordenador'
                                    ? 'Modo entrenamiento rápido'
                                    : state.profesora.roleEs
                                }
                                hy={
                                  state.mode === 'vs-ordenador'
                                    ? 'Արագ մարզման ռեժիմ'
                                    : state.profesora.roleHy
                                }
                                wordLevel={false}
                              />
                            </p>
                          </div>
                        </div>

                        <div className="text-right shrink-0">
                          <div className="font-mono tabular-nums text-4xl font-extrabold text-amber-400 leading-none">
                            {state.mode === 'equipo' ? state.teamScore : state.profesora.score}
                          </div>
                          <div className="text-xs text-zinc-400 mt-1">
                            {state.profesora.wins} victorias · {state.profesora.achievements.length} medallas
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 4 MODES SELECTOR */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 pt-1">
                    {(
                      [
                        {
                          id: 'vs-profesora',
                          title: 'Juegos en duelo',
                          hy: 'Խաղերի մենամարտ',
                          icon: Swords,
                        },
                        {
                          id: 'equipo',
                          title: 'Juegos en equipo',
                          hy: 'Թիմային խաղեր',
                          icon: Users,
                        },
                        {
                          id: 'vs-ordenador',
                          title: 'Juegos en solitario',
                          hy: 'Մենախաղ',
                          icon: Cpu,
                        },
                        {
                          id: 'copa',
                          title: 'Copa de campeones',
                          hy: 'Չեմպիոնների գավաթ',
                          icon: Trophy,
                        },
                      ] as const
                    ).map((m) => {
                      const Icon = m.icon;
                      const active = state.mode === m.id;
                      return (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => {
                            soundEngine.playClick();
                            handleSetMode(m.id);
                            if (m.id === 'copa') setView('copa');
                          }}
                          className={`flex items-center gap-3 px-4 py-3 rounded-xl border text-left transition-all cursor-pointer ${
                            active
                              ? 'bg-orange-500 text-black border-orange-400'
                              : 'bg-[#14161D]/90 hover:bg-[#1E222E] text-white border-white/10'
                          }`}
                        >
                          <Icon
                            className={`w-5 h-5 shrink-0 ${
                              active ? 'text-black' : 'text-amber-400'
                            }`}
                          />
                          <div className="min-w-0">
                            <div className="text-sm font-bold truncate">{m.title}</div>
                            <div
                              className={`text-xs truncate ${
                                active ? 'text-black/75 font-medium' : 'text-zinc-400'
                              }`}
                            >
                              {m.hy}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </section>

              {/* FEATURED SPEED CHALLENGE: CONTRARRELOJ DE NÚMEROS */}
              <section className="rounded-2xl bg-gradient-to-r from-orange-500/15 via-[#14161D] to-amber-500/15 border border-orange-500/40 p-5 sm:p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-orange-500/20 border border-orange-500/40 flex items-center justify-center text-orange-400 shrink-0">
                    <Timer className="w-6 h-6" />
                  </div>
                  <div className="space-y-1">
                    <div className="text-xs font-semibold text-amber-400">
                      Nuevo reto de velocidad · Արագության մրցույթ
                    </div>
                    <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                      <EsText
                        text="CONTRARRELOJ DE NÚMEROS — ¿Quién los dice más rápido?"
                        hy="ԹՎԵՐԻ ԱՐԱԳՈՒԹՅԱՆ ՄՐՑՈՒՅԹ — Ո՞վ ավելի արագ կասի թվերը։"
                        wordLevel={false}
                      />
                    </h2>
                    <p className="text-xs sm:text-sm text-zinc-300">
                      <EsText
                        text="Compite contra el cronómetro diciendo 10, 15 o 20 números en español o haz un sprint de 30 segundos y bate el récord."
                        hy="Մրցիր վայրկյանաչափի դեմ՝ արագ ասելով 10, 15 կամ 20 թիվ իսպաներենով, կամ անցիր 30-վայրկյանանոց սպրինտ և սահմանիր ռեկորդ։"
                      />
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleLaunchGame('contrarreloj-numeros')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-orange-500 hover:bg-orange-400 text-black font-extrabold text-sm whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>Jugar contrarreloj</span>
                </button>
              </section>

              {/* 21-GAME CHAMPIONSHIP DIRECTORY */}
              <section className="space-y-5">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                  <div>
                    <h2 className="font-display text-3xl font-extrabold text-white tracking-tight">
                      <EsText
                        text="Los 21 juegos del campeonato"
                        hy="Առաջնության 21 խաղերը"
                        wordLevel={false}
                      />
                    </h2>
                    <p className="text-sm text-zinc-400 mt-0.5">
                      <EsText
                        text="Elige cualquier desafío para empezar a jugar y hablar en español."
                        hy="Ընտրիր ցանկացած խաղ՝ խաղալու և իսպաներեն խոսելու համար։"
                      />
                    </p>
                  </div>

                  {/* Category Filter */}
                  <div className="flex flex-wrap gap-1.5">
                    {(
                      [
                        { id: 'todos', label: 'Todos (21)' },
                        { id: 'numeros', label: 'Números y Lógica' },
                        { id: 'arena', label: 'Campeonato y Acción' },
                        { id: 'palabras', label: 'Palabras y Mente' },
                        { id: 'especial', label: 'Retos Especiales' },
                      ] as { id: CategoryFilter; label: string }[]
                    ).map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => {
                          soundEngine.playClick();
                          setCategoryFilter(cat.id);
                        }}
                        className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                          categoryFilter === cat.id
                            ? 'bg-orange-500 text-black'
                            : 'bg-[#14161D] hover:bg-[#1E222E] text-zinc-300 border border-white/10'
                        }`}
                      >
                        {cat.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Games Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {filteredGames.map((game) => {
                    const isCupGame = state.championship.playlist.includes(game.id);
                    return (
                      <article
                        key={game.id}
                        className="group rounded-xl bg-[#14161D] hover:bg-[#191C26] border border-white/10 hover:border-orange-500/45 p-5 flex flex-col justify-between gap-4 transition-all"
                      >
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-xs text-zinc-400 font-medium">
                            <span>
                              Juego {String(game.number).padStart(2, '0')} · {game.categoryLabel}
                            </span>
                            {isCupGame && (
                              <Trophy
                                className="w-3.5 h-3.5 text-amber-400 shrink-0"
                                aria-label="Incluido en la Copa"
                              />
                            )}
                          </div>

                          <h3 className="font-display text-xl font-extrabold text-white group-hover:text-orange-400 transition-colors leading-tight">
                            <EsText text={game.title} hy={game.titleHy} wordLevel={false} />
                          </h3>

                          <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                            <EsText text={game.subtitle} hy={game.subtitleHy} />
                          </p>
                        </div>

                        <div className="flex items-center gap-2 pt-2 border-t border-white/5">
                          <button
                            type="button"
                            onClick={() => handleLaunchGame(game.id)}
                            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-orange-500 hover:bg-orange-400 text-black text-xs font-bold transition-colors cursor-pointer"
                          >
                            <Play className="w-3.5 h-3.5 fill-current" />
                            <span>Jugar</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              soundEngine.playClick();
                              setRulesModalGame(game);
                            }}
                            className="p-2 rounded-lg bg-[#1E222E] hover:bg-[#2A2F40] text-zinc-300 border border-white/10 transition-colors cursor-pointer"
                            title="Cómo jugar"
                          >
                            <HelpCircle className="w-4 h-4" />
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>

              {/* TROPHIES & MEDALS VITRINE */}
              <section className="rounded-2xl bg-[#14161D] border border-white/10 p-6 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                  <img
                    src={ASSETS.trophyCup}
                    alt="Copa de Campeones"
                    referrerPolicy="no-referrer"
                    className="w-16 h-16 rounded-xl object-cover border border-amber-500/40 shrink-0"
                  />
                  <div>
                    <h3 className="font-display text-2xl font-extrabold text-white">
                      <EsText text="Vitrina de logros" hy="Նվաճումների ցուցափեղկ" wordLevel={false} />
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-400">
                      <EsText
                        text="Desbloquea medallas ganando rondas, hablando en español y completando la Copa."
                        hy="Բացիր մեդալներ՝ հաղթելով փուլերում, խոսելով իսպաներեն և ավարտելով Գավաթը։"
                      />
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {Object.entries(ACHIEVEMENTS_CATALOG).map(([key, label]) => {
                    const earned =
                      state.raz.achievements.includes(key) ||
                      state.profesora.achievements.includes(key);
                    return (
                      <div
                        key={key}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold ${
                          earned
                            ? 'bg-amber-500/15 border-amber-500/40 text-amber-200'
                            : 'bg-[#191C26] border-white/5 text-zinc-500'
                        }`}
                      >
                        <Award className="w-3.5 h-3.5 shrink-0" />
                        <EsText text={label.es} hy={label.hy} wordLevel={false} />
                      </div>
                    );
                  })}
                </div>
              </section>
            </div>
          )}

          {/* VIEW 2: COPA DE CAMPEONES (MULTI-GAME CHAMPIONSHIP) */}
          {view === 'copa' && (
            <section className="space-y-6">
              <div className="rounded-2xl bg-[#14161D] border border-amber-500/35 p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-5">
                  <img
                    src={ASSETS.trophyCup}
                    alt="Copa de Campeones"
                    referrerPolicy="no-referrer"
                    className="w-24 h-24 rounded-2xl object-cover border-2 border-amber-500/50 shrink-0"
                  />
                  <div className="space-y-1.5">
                    <p className="text-xs font-semibold text-amber-400">
                      COPA DE CAMPEONES · Չեմպիոնների մեծ գավաթ
                    </p>
                    <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
                      <EsText
                        text="Gran Torneo de la Clase"
                        hy="Դասի մեծ առաջնություն"
                        wordLevel={false}
                      />
                    </h1>
                    <p className="text-sm text-zinc-300">
                      <EsText
                        text="Completad juntos la lista de pruebas para levantar la Copa."
                        hy="Միասին անցեք խաղերի ցանկը՝ գավաթը նվաճելու համար։"
                      />
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 bg-[#1A1D28] border border-white/10 rounded-xl px-5 py-4 shrink-0">
                  <div className="text-center">
                    <div className="text-xs text-zinc-400">RAZ 7</div>
                    <div className="font-mono tabular-nums text-3xl font-extrabold text-orange-400">
                      {state.championship.razCupPoints}
                    </div>
                  </div>
                  <span className="text-zinc-600 font-bold text-xl">:</span>
                  <div className="text-center">
                    <div className="text-xs text-zinc-400">PROFESORA</div>
                    <div className="font-mono tabular-nums text-3xl font-extrabold text-amber-400">
                      {state.championship.profCupPoints}
                    </div>
                  </div>
                </div>
              </div>

              {cupFinished ? (
                <div className="rounded-2xl bg-gradient-to-br from-amber-500/20 via-[#161923] to-orange-500/20 border border-amber-500/50 p-8 text-center space-y-4">
                  <Trophy className="w-14 h-14 text-amber-400 mx-auto" />
                  <h2 className="font-display text-4xl font-extrabold text-white">
                    <EsText
                      text="¡CAMPEONES DE LA COPA RAZ 7!"
                      hy="ՌԱԶ 7 ԳԱՎԱԹԻ ՉԵՄՊԻՈՆՆԵՐ։"
                      wordLevel={false}
                    />
                  </h2>
                  <p className="text-base text-zinc-200 max-w-xl mx-auto">
                    <EsText
                      text="Habéis superado todas las pruebas del campeonato hablando en español. ¡Bravo, equipo!"
                      hy="Դուք հաղթահարեցիք առաջնության բոլոր փուլերը՝ խոսելով իսպաներեն։ Բրավո՛, թիմ։"
                    />
                  </p>
                  <div className="flex flex-wrap justify-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.playApplause();
                        setHablamosOpen(true);
                      }}
                      className="px-5 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-black font-bold text-sm cursor-pointer"
                    >
                      Entrevista de campeones (Hablamos juntos)
                    </button>
                    <button
                      type="button"
                      onClick={handleStartChampionship}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1F2330] hover:bg-[#2A2F42] text-white font-semibold text-sm border border-white/10 cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" /> Jugar nueva Copa
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="text-sm text-zinc-300">
                    Progreso:{' '}
                    <strong className="text-white font-mono">
                      {state.championship.completedGames.length} / {state.championship.playlist.length}
                    </strong>{' '}
                    pruebas completadas
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {cupNextGameId && (
                      <button
                        type="button"
                        onClick={() => {
                          setState((prev) => ({
                            ...prev,
                            mode: 'copa',
                            championship: { ...prev.championship, active: true },
                          }));
                          handleLaunchGame(cupNextGameId);
                        }}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-orange-500 hover:bg-orange-400 text-black font-bold text-sm cursor-pointer"
                      >
                        <Play className="w-4 h-4 fill-current" />
                        <span>Jugar siguiente prueba</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setView('profesora')}
                      className="px-4 py-2.5 rounded-lg bg-[#1A1D28] hover:bg-[#242838] border border-white/10 text-zinc-200 text-sm font-semibold cursor-pointer"
                    >
                      Personalizar pruebas
                    </button>
                    <button
                      type="button"
                      onClick={handleStartChampionship}
                      className="px-4 py-2.5 rounded-lg bg-[#1A1D28] hover:bg-[#242838] border border-white/10 text-zinc-400 hover:text-white text-sm font-semibold cursor-pointer"
                    >
                      Reiniciar Copa
                    </button>
                  </div>
                </div>
              )}

              {/* Ordered Championship Playlist */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {state.championship.playlist.map((gId, idx) => {
                  const meta = GAMES_CATALOG.find((g) => g.id === gId);
                  if (!meta) return null;
                  const done = state.championship.completedGames.includes(gId);
                  const isNext = gId === cupNextGameId;
                  return (
                    <div
                      key={gId}
                      className={`p-5 rounded-xl border flex flex-col justify-between gap-4 ${
                        done
                          ? 'bg-emerald-500/10 border-emerald-500/35'
                          : isNext
                          ? 'bg-orange-500/10 border-orange-500/50'
                          : 'bg-[#14161D] border-white/10'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between text-xs font-semibold">
                          <span className={isNext ? 'text-orange-400' : 'text-zinc-400'}>
                            Fase {idx + 1} de {state.championship.playlist.length}
                          </span>
                          {done ? (
                            <span className="inline-flex items-center gap-1 text-emerald-400">
                              <Check className="w-3.5 h-3.5" /> Completada
                            </span>
                          ) : isNext ? (
                            <span className="text-amber-300">Siguiente</span>
                          ) : null}
                        </div>
                        <h3 className="font-display text-2xl font-extrabold text-white mt-1">
                          {meta.title}
                        </h3>
                        <p className="text-xs text-zinc-400 mt-1">{meta.subtitle}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setState((prev) => ({
                            ...prev,
                            mode: 'copa',
                            championship: { ...prev.championship, active: true },
                          }));
                          handleLaunchGame(gId);
                        }}
                        className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-xs font-bold cursor-pointer ${
                          isNext
                            ? 'bg-orange-500 hover:bg-orange-400 text-black'
                            : 'bg-[#202432] hover:bg-[#2B3042] text-white'
                        }`}
                      >
                        <Play className="w-3.5 h-3.5" />
                        <span>{done ? 'Volver a jugar' : 'Entrar en esta fase'}</span>
                      </button>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* VIEW 3: PALABRAS PARA REPASAR */}
          {view === 'repaso' && (
            <section className="space-y-6">
              <div className="rounded-2xl bg-[#14161D] border border-white/10 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-amber-400">
                    MI VOCABULARIO · Կրկնելու բառեր
                  </p>
                  <h1 className="font-display text-3xl font-extrabold text-white mt-1">
                    <EsText
                      text="Palabras para repasar"
                      hy="Բառեր՝ կրկնելու համար"
                      wordLevel={false}
                    />
                  </h1>
                  <p className="text-sm text-zinc-400 mt-1">
                    <EsText
                      text="Cada palabra que guardes al traducir aparece aquí para escucharla y repasarla."
                      hy="Թարգմանելիս պահպանված յուրաքանչյուր բառ հայտնվում է այստեղ՝ լսելու և կրկնելու համար։"
                    />
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setHideReviewHy((v) => !v)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#1E222F] hover:bg-[#282D3E] border border-white/10 text-sm font-semibold text-amber-200 cursor-pointer whitespace-nowrap"
                >
                  {hideReviewHy ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                  <span>{hideReviewHy ? 'Mostrar traducciones' : 'Modo memoria (ocultar HY)'}</span>
                </button>
              </div>

              {/* Quick Add Form */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!quickWordEs.trim() || !quickWordHy.trim()) return;
                  handleSaveReviewWord(quickWordEs, quickWordHy);
                  soundEngine.playCorrect();
                  setQuickWordEs('');
                  setQuickWordHy('');
                }}
                className="rounded-xl bg-[#14161D] border border-white/10 p-4 grid grid-cols-1 sm:grid-cols-5 gap-3"
              >
                <input
                  type="text"
                  value={quickWordEs}
                  onChange={(e) => setQuickWordEs(e.target.value)}
                  placeholder="Nueva palabra o frase en español..."
                  className="sm:col-span-2 px-3.5 py-2.5 rounded-lg bg-[#1C1F2B] border border-white/10 text-sm text-white placeholder:text-zinc-500"
                  required
                />
                <input
                  type="text"
                  value={quickWordHy}
                  onChange={(e) => setQuickWordHy(e.target.value)}
                  placeholder="Թարգմանությունը արևելահայերեն..."
                  className="sm:col-span-2 px-3.5 py-2.5 rounded-lg bg-[#1C1F2B] border border-white/10 text-sm text-white placeholder:text-zinc-500"
                  required
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-orange-500 hover:bg-orange-400 text-black font-bold text-sm cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Guardar
                </button>
              </form>

              {/* Flashcard Grid */}
              {state.reviewWords.length === 0 ? (
                <div className="rounded-xl bg-[#14161D] border border-white/10 p-10 text-center space-y-2">
                  <Bookmark className="w-8 h-8 text-zinc-500 mx-auto" />
                  <p className="text-sm text-zinc-400">
                    Haz clic en cualquier palabra española y pulsa el icono de marcador para guardarla aquí.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {state.reviewWords.map((w) => (
                    <div
                      key={w.id}
                      className="rounded-xl bg-[#14161D] border border-white/10 p-5 flex flex-col justify-between gap-4"
                    >
                      <div className="space-y-1.5">
                        <div className="text-xl font-bold text-white">
                          <EsText text={w.es} hy={w.hy} wordLevel={false} />
                        </div>
                        <div className="text-sm text-amber-300 font-medium">
                          {hideReviewHy ? 'Haz clic en la palabra para comprobar...' : w.hy}
                        </div>
                      </div>
                      <div className="flex items-center justify-between pt-3 border-t border-white/5">
                        <button
                          type="button"
                          onClick={() => soundEngine.speakSpanish(w.es)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1F2330] hover:bg-orange-500/20 text-xs font-semibold text-amber-300 cursor-pointer"
                        >
                          <Volume2 className="w-3.5 h-3.5" /> Escuchar
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteReviewWord(w.id)}
                          className="p-1.5 rounded-lg text-zinc-500 hover:text-red-300 hover:bg-red-500/10 cursor-pointer"
                          title="Eliminar"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}

          {/* VIEW 4: MODO PROFESORA */}
          {view === 'profesora' && (
            <TeacherPanel
              state={state}
              onUpdateSettings={handleUpdateSettings}
              onAdjustScore={handleAdjustScore}
              onSetMode={handleSetMode}
              onSwapRoles={handleSwapRoles}
              onLaunchGame={handleLaunchGame}
              onLaunchRandomGame={handleLaunchRandomGame}
              onUpdatePlaylist={(playlist) =>
                setState((prev) => ({
                  ...prev,
                  championship: { ...prev.championship, playlist },
                }))
              }
              onStartChampionship={handleStartChampionship}
              onAddCustomQuestion={handleAddCustomQuestion}
              onDeleteCustomQuestion={handleDeleteCustomQuestion}
              onAddCustomSecret={handleAddCustomSecret}
              onDeleteCustomSecret={handleDeleteCustomSecret}
              onAddReviewWord={handleSaveReviewWord}
              onDeleteReviewWord={handleDeleteReviewWord}
              onResetScores={handleResetScores}
              onResetAll={handleResetAll}
            />
          )}

          {/* VIEW 5: ACTIVE GAME STAGE */}
          {view === 'game' && (
            <div className="space-y-5">
              {/* Active Copa de Campeones Banner */}
              {state.championship.active && state.mode === 'copa' && (
                <div className="rounded-xl bg-amber-500/10 border border-amber-500/35 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 text-sm">
                    <Trophy className="w-4 h-4 text-amber-400 shrink-0" />
                    <span className="font-bold text-amber-200">Copa de Campeones</span>
                    <span className="text-zinc-300">
                      · Prueba {state.championship.completedGames.length + 1} de{' '}
                      {state.championship.playlist.length}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setView('copa')}
                    className="inline-flex items-center gap-1 text-xs font-bold text-orange-300 hover:text-orange-200 cursor-pointer"
                  >
                    <span>Ver clasificación de la Copa</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}

              {/* Broadcast Scoreboard + Optional Timer + Hablamos Juntos */}
              <GameArenaHeader
                state={state}
                gameMeta={activeGameMeta}
                onBack={() => {
                  soundEngine.playClick();
                  setView('lobby');
                }}
                onAwardOral={(player) => handleAdjustScore(player, 10, true)}
                onOpenHablamos={() => {
                  soundEngine.playClick();
                  setHablamosOpen(true);
                }}
              />

              {/* Student Survival Expressions Toolbox */}
              <SupportToolbox />

              {/* Active Game Component */}
              <div>{renderActiveGame()}</div>

              {/* Teacher Custom Questions Bonus Card (if any exist for this game or general) */}
              {relevantCustomQuestions.length > 0 && (
                <div className="rounded-2xl bg-[#14161D] border border-amber-500/30 p-5 space-y-3">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-400" />
                    <h3 className="text-sm font-bold text-amber-200">
                      Preguntas extra creadas por la profesora ({relevantCustomQuestions.length})
                    </h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {relevantCustomQuestions.map((cq) => {
                      const revealed = customOpenIds.includes(cq.id);
                      return (
                        <div
                          key={cq.id}
                          className="p-4 rounded-xl bg-[#1A1D27] border border-white/10 space-y-2"
                        >
                          <p className="text-sm font-bold text-white">
                            <EsText text={cq.promptEs} hy={cq.promptHy} />
                          </p>
                          <p className="text-xs text-zinc-400">
                            Pista: <EsText text={cq.hintEs} hy={cq.hintHy} />
                          </p>
                          <div className="flex items-center gap-2 pt-1">
                            <button
                              type="button"
                              onClick={() => soundEngine.speakSpanish(cq.promptEs)}
                              className="px-2.5 py-1 rounded bg-[#242836] text-xs text-amber-300 cursor-pointer"
                            >
                              Escuchar
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                setCustomOpenIds((prev) =>
                                  prev.includes(cq.id)
                                    ? prev.filter((x) => x !== cq.id)
                                    : [...prev, cq.id]
                                )
                              }
                              className="px-2.5 py-1 rounded bg-emerald-500/20 text-xs font-semibold text-emerald-200 cursor-pointer"
                            >
                              {revealed ? 'Ocultar respuesta' : 'Ver respuesta'}
                            </button>
                          </div>
                          {revealed && (
                            <div className="pt-2 border-t border-white/10 text-xs">
                              <span className="text-emerald-300 font-bold">{cq.answerEs}</span>{' '}
                              <span className="text-zinc-400">({cq.answerHy})</span>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}
        </main>

        {/* ================= FLOATING CELEBRATION TOAST ================= */}
        {toast && (
          <div className="fixed top-20 right-4 z-50 max-w-sm rounded-xl bg-[#161923]/95 backdrop-blur-md border border-orange-500/50 shadow-2xl px-4 py-3 flex items-start gap-3">
            <Flame className="w-5 h-5 text-orange-400 shrink-0 mt-0.5" />
            <div className="min-w-0">
              <div className="text-sm font-bold text-white leading-snug">{toast.titleEs}</div>
              <div className="text-xs text-amber-200/90 mt-0.5 leading-snug">
                {toast.subtitleHy}
              </div>
            </div>
          </div>
        )}

        {/* ================= MODALS: CÓMO JUGAR & HABLAMOS JUNTOS ================= */}
        <RulesModal
          gameMeta={rulesModalGame}
          onClose={() => setRulesModalGame(null)}
        />

        <HablamosJuntosModal
          open={hablamosOpen}
          gameTitle={activeGameMeta.title}
          onClose={() => setHablamosOpen(false)}
          onAwardSpeaking={(player, pts) => handleAdjustScore(player, pts, true)}
        />
      </div>
    </TranslationProvider>
  );
}
