import React, { useState } from 'react';
import {
  Sliders,
  Trophy,
  Plus,
  Trash2,
  Eye,
  EyeOff,
  Shuffle,
  Play,
  Volume2,
  RefreshCw,
  RotateCcw,
  BookOpen,
  KeyRound,
  Check,
  Clock,
  Sparkles,
} from 'lucide-react';
import {
  AppSettings,
  AppState,
  CustomQuestion,
  CustomSecret,
  DifficultyLevel,
  GameId,
  GameMode,
  GAMES_CATALOG,
  PlayerId,
} from './types';
import { EsText } from './uiShared';
import { soundEngine } from './sound';
import { DETECTIVE_CASES } from './dataGamesPart2';
import { ESCAPE_ROOMS } from './dataSpecialGames';
import { MYSTERY_NUMBER_RIDDLES } from './dataNumbersMath';
import { numberToSpanish } from './dictionary';

export interface TeacherPanelProps {
  state: AppState;
  onUpdateSettings: (patch: Partial<AppSettings>) => void;
  onAdjustScore: (target: PlayerId | 'equipo', delta: number, isOral?: boolean) => void;
  onSetMode: (mode: GameMode) => void;
  onSwapRoles: () => void;
  onLaunchGame: (gameId: GameId) => void;
  onLaunchRandomGame: () => void;
  onUpdatePlaylist: (playlist: GameId[]) => void;
  onStartChampionship: () => void;
  onAddCustomQuestion: (q: Omit<CustomQuestion, 'id'>) => void;
  onDeleteCustomQuestion: (id: string) => void;
  onAddCustomSecret: (s: Omit<CustomSecret, 'id'>) => void;
  onDeleteCustomSecret: (id: string) => void;
  onAddReviewWord: (es: string, hy: string) => void;
  onDeleteReviewWord: (id: string) => void;
  onResetScores: () => void;
  onResetAll: () => void;
}

type TeacherTab = 'control' | 'juegos' | 'crear' | 'repaso';

export const TeacherPanel: React.FC<TeacherPanelProps> = ({
  state,
  onUpdateSettings,
  onAdjustScore,
  onSetMode,
  onSwapRoles,
  onLaunchGame,
  onLaunchRandomGame,
  onUpdatePlaylist,
  onStartChampionship,
  onAddCustomQuestion,
  onDeleteCustomQuestion,
  onAddCustomSecret,
  onDeleteCustomSecret,
  onAddReviewWord,
  onDeleteReviewWord,
  onResetScores,
  onResetAll,
}) => {
  const [tab, setTab] = useState<TeacherTab>('control');
  const [confirmReset, setConfirmReset] = useState<'none' | 'scores' | 'all'>('none');

  // Custom question form state
  const [qGame, setQGame] = useState<GameId | 'general'>('general');
  const [qPromptEs, setQPromptEs] = useState('');
  const [qPromptHy, setQPromptHy] = useState('');
  const [qHintEs, setQHintEs] = useState('');
  const [qHintHy, setQHintHy] = useState('');
  const [qAnswerEs, setQAnswerEs] = useState('');
  const [qAnswerHy, setQAnswerHy] = useState('');

  // Custom secret form state
  const [sType, setSType] = useState<'numero' | 'palabra' | 'personaje'>('palabra');
  const [sAuthor, setSAuthor] = useState<PlayerId>('profesora');
  const [sValue, setSValue] = useState('');
  const [sClueEs, setSClueEs] = useState('');
  const [sClueHy, setSClueHy] = useState('');

  // Teacher answer key visibility (hidden by default so Raz never sees answers accidentally)
  const [showAnswerKeys, setShowAnswerKeys] = useState(false);
  const [keySection, setKeySection] = useState<'detective' | 'escape' | 'numeros' | 'propios'>('detective');
  const [revealedSecretIds, setRevealedSecretIds] = useState<string[]>([]);

  // Review word form state
  const [newWordEs, setNewWordEs] = useState('');
  const [newWordHy, setNewWordHy] = useState('');

  const handleSaveQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!qPromptEs.trim() || !qAnswerEs.trim()) return;
    onAddCustomQuestion({
      gameId: qGame,
      promptEs: qPromptEs.trim(),
      promptHy: qPromptHy.trim() || 'Հարց ուսուցչուհու կողմից',
      hintEs: qHintEs.trim() || 'Piensa con calma y lee las palabras clave.',
      hintHy: qHintHy.trim() || 'Հանգիստ մտածիր և կարդա հիմնաբառերը։',
      answerEs: qAnswerEs.trim(),
      answerHy: qAnswerHy.trim() || qAnswerEs.trim(),
    });
    soundEngine.playCorrect();
    setQPromptEs('');
    setQPromptHy('');
    setQHintEs('');
    setQHintHy('');
    setQAnswerEs('');
    setQAnswerHy('');
  };

  const handleSaveSecret = (e: React.FormEvent) => {
    e.preventDefault();
    if (!sValue.trim()) return;
    onAddCustomSecret({
      type: sType,
      author: sAuthor,
      value: sValue.trim(),
      cluesEs: sClueEs.trim() ? [sClueEs.trim()] : ['Adivina mi secreto haciendo preguntas en español.'],
      cluesHy: sClueHy.trim() ? [sClueHy.trim()] : ['Գուշակիր իմ գաղտնիքը՝ հարցեր տալով իսպաներենով։'],
    });
    soundEngine.playCorrect();
    setSValue('');
    setSClueEs('');
    setSClueHy('');
  };

  const handleSaveWord = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWordEs.trim() || !newWordHy.trim()) return;
    onAddReviewWord(newWordEs.trim(), newWordHy.trim());
    soundEngine.playCorrect();
    setNewWordEs('');
    setNewWordHy('');
  };

  const togglePlaylistGame = (gameId: GameId) => {
    soundEngine.playClick();
    const exists = state.championship.playlist.includes(gameId);
    if (exists) {
      if (state.championship.playlist.length <= 1) return;
      onUpdatePlaylist(state.championship.playlist.filter((id) => id !== gameId));
    } else {
      onUpdatePlaylist([...state.championship.playlist, gameId]);
    }
  };

  const toggleSecretReveal = (id: string) => {
    setRevealedSecretIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  return (
    <section className="space-y-6">
      {/* Header Banner */}
      <div className="rounded-2xl bg-[#14161D] border border-amber-500/30 p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-amber-400">
            MODO PROFESORA · Ուսուցչուհու կառավարման վահանակ
          </p>
          <h1 className="text-3xl font-extrabold text-white tracking-tight mt-1">
            <EsText
              text="Panel de control de la clase"
              hy="Դասի կառավարման վահանակ"
              wordLevel={false}
            />
          </h1>
          <p className="text-sm text-zinc-400 mt-1">
            <EsText
              text="Elige juegos, ajusta puntos, crea tus propias preguntas y consulta las respuestas aparte."
              hy="Ընտրեք խաղեր, կարգավորեք միավորները, ստեղծեք ձեր հարցերը և առանձին դիտեք պատասխանները։"
            />
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onLaunchRandomGame}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#1E222F] hover:bg-[#272C3D] border border-white/10 text-sm font-semibold text-white cursor-pointer whitespace-nowrap"
          >
            <Shuffle className="w-4 h-4 text-amber-400" />
            <span>Juego aleatorio</span>
          </button>
          <button
            type="button"
            onClick={onStartChampionship}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-orange-500 hover:bg-orange-400 text-black text-sm font-bold cursor-pointer whitespace-nowrap"
          >
            <Trophy className="w-4 h-4" />
            <span>Iniciar Copa ({state.championship.playlist.length})</span>
          </button>
        </div>
      </div>

      {/* Section Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-white/10 pb-3">
        {(
          [
            { id: 'control', label: 'Control y puntos', icon: Sliders },
            { id: 'juegos', label: 'Juegos y Copa', icon: Trophy },
            { id: 'crear', label: 'Crear retos y Clave', icon: KeyRound },
            { id: 'repaso', label: 'Repaso e Historial', icon: BookOpen },
          ] as const
        ).map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setTab(item.id);
              }}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                active
                  ? 'bg-orange-500 text-black'
                  : 'bg-[#171A23] text-zinc-300 hover:bg-[#222634] border border-white/10'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: CONTROL & SCORES */}
      {tab === 'control' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Manual Score Control */}
          <div className="rounded-2xl bg-[#14161D] border border-white/10 p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-white">
                <EsText text="Marcador y puntos orales" hy="Հաշվատախտակ և բանավոր միավորներ" wordLevel={false} />
              </h2>
              <button
                type="button"
                onClick={onSwapRoles}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1E222E] hover:bg-[#292E3F] border border-white/10 text-xs font-semibold text-amber-300 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Cambiar turno ({state.activeTurn === 'raz' ? 'RAZ 7' : 'PROFESORA'})</span>
              </button>
            </div>

            {/* RAZ 7 Score Row */}
            <div className="p-4 rounded-xl bg-[#1A1D27] border border-orange-500/25 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-bold text-white">RAZ 7</div>
                  <div className="text-xs text-zinc-400">
                    Victorias: {state.raz.wins} · Bonos orales: {state.raz.oralBonuses}
                  </div>
                </div>
                <span className="font-mono tabular-nums text-3xl font-extrabold text-orange-400">
                  {state.raz.score}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {[-5, 5, 10, 20].map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => onAdjustScore('raz', val)}
                    className="px-3 py-1.5 rounded-lg bg-[#242836] hover:bg-orange-500/25 border border-white/10 text-xs font-mono font-bold text-zinc-100 cursor-pointer"
                  >
                    {val > 0 ? `+${val}` : val}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => onAdjustScore('raz', 15, true)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-orange-500/20 hover:bg-orange-500/35 border border-orange-500/40 text-xs font-semibold text-orange-200 cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" /> +15 por hablar
                </button>
              </div>
            </div>

            {/* PROFESORA Score Row */}
            <div className="p-4 rounded-xl bg-[#1A1D27] border border-amber-500/25 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-bold text-white">PROFESORA</div>
                  <div className="text-xs text-zinc-400">
                    Victorias: {state.profesora.wins} · Bonos orales: {state.profesora.oralBonuses}
                  </div>
                </div>
                <span className="font-mono tabular-nums text-3xl font-extrabold text-amber-400">
                  {state.profesora.score}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {[-5, 5, 10, 20].map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => onAdjustScore('profesora', val)}
                    className="px-3 py-1.5 rounded-lg bg-[#242836] hover:bg-amber-500/25 border border-white/10 text-xs font-mono font-bold text-zinc-100 cursor-pointer"
                  >
                    {val > 0 ? `+${val}` : val}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => onAdjustScore('profesora', 15, true)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/35 border border-amber-500/40 text-xs font-semibold text-amber-200 cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" /> +15 por responder
                </button>
              </div>
            </div>

            {/* TEAM Score Row */}
            <div className="p-4 rounded-xl bg-[#1A1D27] border border-white/10 flex items-center justify-between gap-3">
              <div>
                <div className="font-bold text-white">MODO EQUIPO</div>
                <div className="text-xs text-zinc-400">Puntuación cooperativa</div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onAdjustScore('equipo', 10)}
                  className="px-3 py-1.5 rounded-lg bg-[#242836] hover:bg-emerald-500/20 border border-white/10 text-xs font-mono font-bold text-emerald-300 cursor-pointer"
                >
                  +10
                </button>
                <button
                  type="button"
                  onClick={() => onAdjustScore('equipo', 25)}
                  className="px-3 py-1.5 rounded-lg bg-[#242836] hover:bg-emerald-500/20 border border-white/10 text-xs font-mono font-bold text-emerald-300 cursor-pointer"
                >
                  +25
                </button>
                <span className="font-mono tabular-nums text-2xl font-extrabold text-emerald-400 ml-2">
                  {state.teamScore}
                </span>
              </div>
            </div>
          </div>

          {/* Lesson Configuration */}
          <div className="rounded-2xl bg-[#14161D] border border-white/10 p-5 space-y-5">
            <h2 className="text-lg font-bold text-white">
              <EsText text="Ajustes de la clase" hy="Դասի կարգավորումներ" wordLevel={false} />
            </h2>

            {/* Game Mode */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-zinc-400 block">Modo de competición</label>
              <div className="grid grid-cols-2 gap-2">
                {(
                  [
                    { id: 'vs-profesora', label: 'Juegos en duelo' },
                    { id: 'equipo', label: 'Juegos en equipo' },
                    { id: 'vs-ordenador', label: 'Juegos en solitario' },
                    { id: 'copa', label: 'Copa de campeones' },
                  ] as const
                ).map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      onSetMode(m.id);
                    }}
                    className={`px-3 py-2.5 rounded-lg text-xs sm:text-sm font-semibold text-left border transition-colors cursor-pointer ${
                      state.mode === m.id
                        ? 'bg-orange-500/20 border-orange-500 text-orange-200'
                        : 'bg-[#1A1D27] border-white/10 text-zinc-300 hover:bg-[#222634]'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Difficulty */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-zinc-400 block">Nivel de dificultad</label>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { id: 'facil', label: 'Fácil (A1 inicio)' },
                    { id: 'normal', label: 'Normal (A1)' },
                    { id: 'campeon', label: 'Campeón (A1+)' },
                  ] as { id: DifficultyLevel; label: string }[]
                ).map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      onUpdateSettings({ difficulty: d.id });
                    }}
                    className={`px-3 py-2 rounded-lg text-xs font-semibold border cursor-pointer ${
                      state.settings.difficulty === d.id
                        ? 'bg-amber-500/20 border-amber-500 text-amber-200'
                        : 'bg-[#1A1D27] border-white/10 text-zinc-300 hover:bg-[#222634]'
                    }`}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Optional Timer */}
            <div className="p-4 rounded-xl bg-[#1A1D27] border border-white/10 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-orange-400" />
                  <span className="text-sm font-semibold text-white">Temporizador opcional</span>
                </div>
                <button
                  type="button"
                  onClick={() => onUpdateSettings({ timerEnabled: !state.settings.timerEnabled })}
                  className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                    state.settings.timerEnabled
                      ? 'bg-orange-500 text-black'
                      : 'bg-[#262B3A] text-zinc-300'
                  }`}
                >
                  {state.settings.timerEnabled ? 'Activado' : 'Desactivado'}
                </button>
              </div>
              {state.settings.timerEnabled && (
                <div className="flex items-center gap-2">
                  <span className="text-xs text-zinc-400">Duración:</span>
                  {[20, 30, 45, 60].map((sec) => (
                    <button
                      key={sec}
                      type="button"
                      onClick={() => onUpdateSettings({ timerSeconds: sec })}
                      className={`px-2.5 py-1 rounded text-xs font-mono font-bold cursor-pointer ${
                        state.settings.timerSeconds === sec
                          ? 'bg-amber-500 text-black'
                          : 'bg-[#252A38] text-zinc-300'
                      }`}
                    >
                      {sec}s
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Audio & Voice Speed */}
            <div className="p-4 rounded-xl bg-[#1A1D27] border border-white/10 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm font-semibold text-white">Sonido y voz española</span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onUpdateSettings({ soundEnabled: !state.settings.soundEnabled })}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                      state.settings.soundEnabled
                        ? 'bg-emerald-500/25 text-emerald-200 border border-emerald-500/40'
                        : 'bg-[#252A38] text-zinc-400'
                    }`}
                  >
                    Efectos: {state.settings.soundEnabled ? 'Sí' : 'No'}
                  </button>
                  <button
                    type="button"
                    onClick={() => onUpdateSettings({ musicEnabled: !state.settings.musicEnabled })}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                      state.settings.musicEnabled
                        ? 'bg-amber-500/25 text-amber-200 border border-amber-500/40'
                        : 'bg-[#252A38] text-zinc-400'
                    }`}
                  >
                    Música: {state.settings.musicEnabled ? 'Sí' : 'No'}
                  </button>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-zinc-400">Velocidad de voz:</span>
                {[
                  { rate: 0.75, label: 'Lenta' },
                  { rate: 0.92, label: 'Normal' },
                  { rate: 1.08, label: 'Rápida' },
                ].map((opt) => (
                  <button
                    key={opt.rate}
                    type="button"
                    onClick={() => {
                      onUpdateSettings({ speechRate: opt.rate });
                      soundEngine.speakSpanish('¡Hola Raz! ¡Vamos a jugar!');
                    }}
                    className={`px-2.5 py-1 rounded text-xs font-semibold cursor-pointer ${
                      Math.abs(state.settings.speechRate - opt.rate) < 0.05
                        ? 'bg-orange-500 text-black'
                        : 'bg-[#252A38] text-zinc-300'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Reset Progress */}
            <div className="pt-2 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
              {confirmReset === 'none' ? (
                <>
                  <button
                    type="button"
                    onClick={() => setConfirmReset('scores')}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#1E222E] hover:bg-red-500/20 text-xs font-semibold text-zinc-300 hover:text-red-200 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Reiniciar marcador
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset('all')}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#1E222E] hover:bg-red-500/20 text-xs font-semibold text-zinc-400 hover:text-red-200 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Reiniciar todo
                  </button>
                </>
              ) : (
                <div className="w-full flex items-center justify-between gap-2 p-3 rounded-lg bg-red-500/15 border border-red-500/40">
                  <span className="text-xs font-semibold text-red-200">
                    {confirmReset === 'scores'
                      ? '¿Poner los marcadores a cero?'
                      : '¿Borrar todo el progreso guardado?'}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        if (confirmReset === 'scores') onResetScores();
                        else onResetAll();
                        setConfirmReset('none');
                      }}
                      className="px-3 py-1 rounded bg-red-500 text-white text-xs font-bold cursor-pointer"
                    >
                      Sí, confirmar
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmReset('none')}
                      className="px-3 py-1 rounded bg-[#242836] text-zinc-200 text-xs font-semibold cursor-pointer"
                    >
                      Cancelar
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: GAMES & COPA PLAYLIST */}
      {tab === 'juegos' && (
        <div className="space-y-5">
          <div className="rounded-2xl bg-[#14161D] border border-amber-500/30 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-white">
                <EsText
                  text="Programa de la Copa de Campeones"
                  hy="Չեմպիոնների գավաթի ծրագիր"
                  wordLevel={false}
                />
              </h2>
              <p className="text-xs text-zinc-400 mt-1">
                Marca los juegos que quieres incluir en el campeonato de hoy ({state.championship.playlist.length} seleccionados).
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() =>
                  onUpdatePlaylist(['adivina-numero', 'batalla-matematica', 'copa-futbol', 'tres-pistas', 'gran-final'])
                }
                className="px-3 py-2 rounded-lg bg-[#1F2330] hover:bg-[#292E40] text-xs font-semibold text-zinc-200 cursor-pointer"
              >
                Pack Clásico (5)
              </button>
              <button
                type="button"
                onClick={() =>
                  onUpdatePlaylist(['carrera-campeones', 'ruleta-suerte', 'verdad-mentira', 'el-detective', 'escape-room'])
                }
                className="px-3 py-2 rounded-lg bg-[#1F2330] hover:bg-[#292E40] text-xs font-semibold text-zinc-200 cursor-pointer"
              >
                Pack Acción (5)
              </button>
              <button
                type="button"
                onClick={onStartChampionship}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-orange-500 hover:bg-orange-400 text-black text-xs font-bold cursor-pointer"
              >
                <Trophy className="w-4 h-4" /> Lanzar Copa
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {GAMES_CATALOG.map((g) => {
              const inCup = state.championship.playlist.includes(g.id);
              return (
                <div
                  key={g.id}
                  className={`p-4 rounded-xl border flex flex-col justify-between gap-3 transition-colors ${
                    inCup
                      ? 'bg-orange-500/10 border-orange-500/45'
                      : 'bg-[#14161D] border-white/10'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between text-xs text-zinc-400">
                      <span>Juego {g.number} · {g.categoryLabel}</span>
                      {inCup && <span className="text-orange-400 font-bold">En la Copa</span>}
                    </div>
                    <h3 className="text-base font-bold text-white mt-1">{g.title}</h3>
                    <p className="text-xs text-zinc-400 mt-0.5">{g.titleHy}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onLaunchGame(g.id)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#202432] hover:bg-orange-500 hover:text-black text-xs font-semibold text-white transition-colors cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5" /> Abrir ahora
                    </button>
                    <button
                      type="button"
                      onClick={() => togglePlaylistGame(g.id)}
                      className={`px-3 py-2 rounded-lg text-xs font-semibold border cursor-pointer ${
                        inCup
                          ? 'bg-orange-500 text-black border-orange-400'
                          : 'bg-[#1A1D28] text-zinc-300 border-white/10 hover:bg-[#242838]'
                      }`}
                    >
                      {inCup ? <Check className="w-4 h-4" /> : '+ Copa'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: CUSTOM QUESTIONS, SECRETS & ANSWER KEYS */}
      {tab === 'crear' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Add Custom Question */}
            <form
              onSubmit={handleSaveQuestion}
              className="rounded-2xl bg-[#14161D] border border-white/10 p-5 space-y-3"
            >
              <h2 className="text-lg font-bold text-white">Crear pregunta propia</h2>
              <p className="text-xs text-zinc-400">
                Añade preguntas personalizadas para practicar vocabulario de la clase de hoy.
              </p>

              <select
                value={qGame}
                onChange={(e) => setQGame(e.target.value as GameId | 'general')}
                className="w-full px-3 py-2 rounded-lg bg-[#1C1F2B] border border-white/10 text-sm text-white"
              >
                <option value="general">Reto general de clase</option>
                {GAMES_CATALOG.map((g) => (
                  <option key={g.id} value={g.id}>
                    {g.number}. {g.title}
                  </option>
                ))}
              </select>

              <input
                type="text"
                value={qPromptEs}
                onChange={(e) => setQPromptEs(e.target.value)}
                placeholder="Pregunta en español (ej. ¿Cuál es el coche favorito de Raz?)"
                className="w-full px-3 py-2 rounded-lg bg-[#1C1F2B] border border-white/10 text-sm text-white placeholder:text-zinc-500"
                required
              />
              <input
                type="text"
                value={qPromptHy}
                onChange={(e) => setQPromptHy(e.target.value)}
                placeholder="Թարգմանություն հայերենով (ըստ ցանկության)"
                className="w-full px-3 py-2 rounded-lg bg-[#1C1F2B] border border-white/10 text-sm text-white placeholder:text-zinc-500"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <input
                  type="text"
                  value={qHintEs}
                  onChange={(e) => setQHintEs(e.target.value)}
                  placeholder="Pista en español"
                  className="px-3 py-2 rounded-lg bg-[#1C1F2B] border border-white/10 text-sm text-white placeholder:text-zinc-500"
                />
                <input
                  type="text"
                  value={qHintHy}
                  onChange={(e) => setQHintHy(e.target.value)}
                  placeholder="Հուշում հայերենով"
                  className="px-3 py-2 rounded-lg bg-[#1C1F2B] border border-white/10 text-sm text-white placeholder:text-zinc-500"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <input
                  type="text"
                  value={qAnswerEs}
                  onChange={(e) => setQAnswerEs(e.target.value)}
                  placeholder="Respuesta correcta (ES)"
                  className="px-3 py-2 rounded-lg bg-[#1C1F2B] border border-white/10 text-sm text-white placeholder:text-zinc-500"
                  required
                />
                <input
                  type="text"
                  value={qAnswerHy}
                  onChange={(e) => setQAnswerHy(e.target.value)}
                  placeholder="Ճիշտ պատասխան (HY)"
                  className="px-3 py-2 rounded-lg bg-[#1C1F2B] border border-white/10 text-sm text-white placeholder:text-zinc-500"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-orange-500 hover:bg-orange-400 text-black font-bold text-sm cursor-pointer"
              >
                <Plus className="w-4 h-4" /> Guardar pregunta
              </button>
            </form>

            {/* Add Custom Secret (Number / Word / Character) */}
            <form
              onSubmit={handleSaveSecret}
              className="rounded-2xl bg-[#14161D] border border-white/10 p-5 space-y-3"
            >
              <h2 className="text-lg font-bold text-white">Crear número, palabra o personaje secreto</h2>
              <p className="text-xs text-zinc-400">
                Tanto Raz como la profesora pueden guardar secretos ocultos para adivinar en clase.
              </p>

              <div className="grid grid-cols-2 gap-2">
                <select
                  value={sType}
                  onChange={(e) => setSType(e.target.value as 'numero' | 'palabra' | 'personaje')}
                  className="px-3 py-2 rounded-lg bg-[#1C1F2B] border border-white/10 text-sm text-white"
                >
                  <option value="numero">Número secreto</option>
                  <option value="palabra">Palabra secreta</option>
                  <option value="personaje">Personaje secreto</option>
                </select>

                <select
                  value={sAuthor}
                  onChange={(e) => setSAuthor(e.target.value as PlayerId)}
                  className="px-3 py-2 rounded-lg bg-[#1C1F2B] border border-white/10 text-sm text-white"
                >
                  <option value="profesora">Creado por Profesora</option>
                  <option value="raz">Creado por RAZ 7</option>
                </select>
              </div>

              <input
                type="password"
                value={sValue}
                onChange={(e) => setSValue(e.target.value)}
                placeholder="Valor secreto (oculto mientras escribes)"
                className="w-full px-3 py-2 rounded-lg bg-[#1C1F2B] border border-white/10 text-sm text-white placeholder:text-zinc-500"
                required
              />
              <input
                type="text"
                value={sClueEs}
                onChange={(e) => setSClueEs(e.target.value)}
                placeholder="Pista 1 en español"
                className="w-full px-3 py-2 rounded-lg bg-[#1C1F2B] border border-white/10 text-sm text-white placeholder:text-zinc-500"
              />
              <input
                type="text"
                value={sClueHy}
                onChange={(e) => setSClueHy(e.target.value)}
                placeholder="Հուշում 1 հայերենով"
                className="w-full px-3 py-2 rounded-lg bg-[#1C1F2B] border border-white/10 text-sm text-white placeholder:text-zinc-500"
              />

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-black font-bold text-sm cursor-pointer"
              >
                <Plus className="w-4 h-4" /> Guardar secreto oculto
              </button>

              {state.customSecrets.length > 0 && (
                <div className="pt-2 border-t border-white/10 space-y-2 max-h-44 overflow-y-auto">
                  {state.customSecrets.map((sec) => {
                    const isOpen = revealedSecretIds.includes(sec.id);
                    return (
                      <div
                        key={sec.id}
                        className="flex items-center justify-between gap-2 p-2.5 rounded-lg bg-[#1B1E29] border border-white/5 text-xs"
                      >
                        <div className="min-w-0">
                          <span className="text-amber-300 font-semibold uppercase">{sec.type}</span>
                          <span className="text-zinc-400"> · {sec.author === 'raz' ? 'RAZ 7' : 'Profesora'}</span>
                          <div className="text-zinc-200 truncate mt-0.5">
                            {isOpen ? `Secreto: ${sec.value}` : `Pista: ${sec.cluesEs[0]}`}
                          </div>
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => toggleSecretReveal(sec.id)}
                            className="p-1.5 rounded bg-[#252938] text-amber-300 cursor-pointer"
                            title={isOpen ? 'Ocultar' : 'Ver secreto'}
                          >
                            {isOpen ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteCustomSecret(sec.id)}
                            className="p-1.5 rounded bg-[#252938] text-zinc-400 hover:text-red-300 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </form>
          </div>

          {/* Separate Teacher Answer Key Vault */}
          <div className="rounded-2xl bg-[#14161D] border border-amber-500/30 p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-white">Clave de respuestas (solo profesora)</h2>
                <p className="text-xs text-zinc-400">
                  Mantenida oculta por defecto para que las respuestas nunca se vean durante la partida.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setShowAnswerKeys((v) => !v);
                }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#202432] hover:bg-amber-500/20 border border-amber-500/40 text-sm font-semibold text-amber-200 cursor-pointer"
              >
                {showAnswerKeys ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                <span>{showAnswerKeys ? 'Ocultar respuestas' : 'Mostrar clave de respuestas'}</span>
              </button>
            </div>

            {showAnswerKeys && (
              <div className="space-y-4 pt-2 border-t border-white/10">
                <div className="flex flex-wrap gap-2">
                  {(
                    [
                      { id: 'detective', label: 'El Detective (6 casos)' },
                      { id: 'escape', label: 'Escape Room (5 salas)' },
                      { id: 'numeros', label: 'El Número Misterioso (55)' },
                      { id: 'propios', label: `Mis preguntas (${state.customQuestions.length})` },
                    ] as const
                  ).map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setKeySection(s.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                        keySection === s.id
                          ? 'bg-orange-500 text-black'
                          : 'bg-[#1D202C] text-zinc-300 hover:bg-[#272B3B]'
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>

                {keySection === 'detective' && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {DETECTIVE_CASES.map((c) => (
                      <div key={c.id} className="p-3.5 rounded-xl bg-[#1A1D27] border border-white/10 space-y-1">
                        <div className="text-sm font-bold text-amber-300">{c.titleEs}</div>
                        <div className="text-xs text-white">{c.solutionEs}</div>
                        <div className="text-xs text-zinc-400">{c.solutionHy}</div>
                      </div>
                    ))}
                  </div>
                )}

                {keySection === 'escape' && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {ESCAPE_ROOMS.map((room) => (
                      <div key={room.id} className="p-3.5 rounded-xl bg-[#1A1D27] border border-white/10 space-y-1.5">
                        <div className="text-sm font-bold text-orange-300">{room.titleEs}</div>
                        {room.puzzles.map((lock, idx) => (
                          <div key={lock.id} className="text-xs text-zinc-200">
                            Candado {idx + 1}: <strong className="text-emerald-300">{lock.answer}</strong> ({lock.displayAnswerEs})
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                )}

                {keySection === 'numeros' && (
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2 max-h-72 overflow-y-auto">
                    {MYSTERY_NUMBER_RIDDLES.map((r) => (
                      <div key={r.id} className="p-2.5 rounded-lg bg-[#1A1D27] border border-white/5 text-xs">
                        <span className="text-zinc-500">#{r.id}</span>{' '}
                        <strong className="text-orange-400 font-mono">{r.answer}</strong>{' '}
                        <span className="text-zinc-300">({numberToSpanish(r.answer)})</span>
                      </div>
                    ))}
                  </div>
                )}

                {keySection === 'propios' && (
                  <div className="space-y-2">
                    {state.customQuestions.length === 0 ? (
                      <p className="text-xs text-zinc-400">Todavía no has creado preguntas personalizadas.</p>
                    ) : (
                      state.customQuestions.map((cq) => (
                        <div
                          key={cq.id}
                          className="p-3.5 rounded-xl bg-[#1A1D27] border border-white/10 flex items-start justify-between gap-3"
                        >
                          <div className="space-y-1 text-xs">
                            <div className="font-bold text-white">{cq.promptEs}</div>
                            <div className="text-zinc-400">{cq.promptHy}</div>
                            <div className="text-emerald-300 font-semibold">
                              Respuesta: {cq.answerEs} ({cq.answerHy})
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => onDeleteCustomQuestion(cq.id)}
                            className="p-1.5 rounded bg-[#252938] text-zinc-400 hover:text-red-300 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 4: REVIEW WORDS & MATCH HISTORY */}
      {tab === 'repaso' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Review Words */}
          <div className="rounded-2xl bg-[#14161D] border border-white/10 p-5 space-y-4">
            <h2 className="text-lg font-bold text-white">
              Palabras para repasar ({state.reviewWords.length})
            </h2>

            <form onSubmit={handleSaveWord} className="grid grid-cols-1 sm:grid-cols-5 gap-2">
              <input
                type="text"
                value={newWordEs}
                onChange={(e) => setNewWordEs(e.target.value)}
                placeholder="Español"
                className="sm:col-span-2 px-3 py-2 rounded-lg bg-[#1C1F2B] border border-white/10 text-sm text-white placeholder:text-zinc-500"
                required
              />
              <input
                type="text"
                value={newWordHy}
                onChange={(e) => setNewWordHy(e.target.value)}
                placeholder="Հայերեն"
                className="sm:col-span-2 px-3 py-2 rounded-lg bg-[#1C1F2B] border border-white/10 text-sm text-white placeholder:text-zinc-500"
                required
              />
              <button
                type="submit"
                className="px-3 py-2 rounded-lg bg-orange-500 hover:bg-orange-400 text-black font-bold text-sm cursor-pointer"
              >
                Añadir
              </button>
            </form>

            <div className="space-y-2 max-h-80 overflow-y-auto">
              {state.reviewWords.map((w) => (
                <div
                  key={w.id}
                  className="flex items-center justify-between gap-2 p-3 rounded-xl bg-[#1A1D27] border border-white/5"
                >
                  <div>
                    <div className="text-sm font-bold text-white">{w.es}</div>
                    <div className="text-xs text-amber-300">{w.hy}</div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => soundEngine.speakSpanish(w.es)}
                      className="p-2 rounded-lg bg-[#242836] hover:bg-orange-500/20 text-amber-300 cursor-pointer"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteReviewWord(w.id)}
                      className="p-2 rounded-lg bg-[#242836] hover:bg-red-500/20 text-zinc-400 hover:text-red-300 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Match History */}
          <div className="rounded-2xl bg-[#14161D] border border-white/10 p-5 space-y-4">
            <h2 className="text-lg font-bold text-white">
              Historial de partidos ({state.history.length})
            </h2>
            {state.history.length === 0 ? (
              <p className="text-sm text-zinc-400">
                Aún no hay rondas completadas. Cuando terminéis un juego, aparecerá aquí el resultado.
              </p>
            ) : (
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {state.history.map((rec) => (
                  <div
                    key={rec.id}
                    className="flex items-center justify-between gap-3 p-3 rounded-xl bg-[#1A1D27] border border-white/5"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-white truncate">{rec.gameTitle}</div>
                      <div className="text-xs text-zinc-400">
                        {new Date(rec.date).toLocaleDateString('es-ES')} ·{' '}
                        {rec.winner === 'raz'
                          ? 'Ganó RAZ 7'
                          : rec.winner === 'profesora'
                          ? 'Ganó Profesora'
                          : rec.winner === 'equipo'
                          ? 'Victoria en equipo'
                          : 'Empate'}
                      </div>
                    </div>
                    <div className="font-mono tabular-nums text-sm font-bold shrink-0">
                      <span className="text-orange-400">{rec.razPoints}</span>
                      <span className="text-zinc-500 mx-1">:</span>
                      <span className="text-amber-400">{rec.profPoints}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
