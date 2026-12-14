import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Volume2,
  Eye,
  Lightbulb,
  Languages,
  HelpCircle,
  ArrowRight,
  RefreshCw,
  BookmarkPlus,
  X,
  MessageCircle,
  Trophy,
  Clock,
  ChevronLeft,
  Check,
  Sparkles,
} from 'lucide-react';
import { AppState, GameMeta, PlayerId } from './types';
import { lookupWordArmenian, translateFallbackSentence, cleanWordToken } from './dictionary';
import { soundEngine } from './sound';
import { HABLAMOS_JUNTOS_DECK, SUPPORT_EXPRESSIONS } from './dataSpecialGames';

// ================= TRANSLATION CONTEXT (CLICK ANY SPANISH -> EASTERN ARMENIAN) =================

export interface TranslationPopupData {
  es: string;
  hy: string;
  wordEs?: string;
  wordHy?: string;
}

interface TranslationContextValue {
  activeTranslation: TranslationPopupData | null;
  showTranslation: (data: TranslationPopupData) => void;
  closeTranslation: () => void;
  onSaveReviewWord: (es: string, hy: string) => void;
}

const TranslationContext = createContext<TranslationContextValue>({
  activeTranslation: null,
  showTranslation: () => {},
  closeTranslation: () => {},
  onSaveReviewWord: () => {},
});

export const useTranslation = () => useContext(TranslationContext);

export const TranslationProvider: React.FC<{
  children: React.ReactNode;
  onSaveReviewWord: (es: string, hy: string) => void;
}> = ({ children, onSaveReviewWord }) => {
  const [activeTranslation, setActiveTranslation] = useState<TranslationPopupData | null>(null);
  const [savedFlag, setSavedFlag] = useState(false);

  const showTranslation = (data: TranslationPopupData) => {
    soundEngine.playClick();
    setSavedFlag(false);
    setActiveTranslation(data);
  };

  const closeTranslation = () => setActiveTranslation(null);

  return (
    <TranslationContext.Provider
      value={{ activeTranslation, showTranslation, closeTranslation, onSaveReviewWord }}
    >
      {children}
      {activeTranslation && (
        <div
          role="dialog"
          aria-label="Traducción al armenio oriental"
          className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 w-[min(94vw,680px)] bg-[#14161D]/95 backdrop-blur-md border border-amber-500/40 rounded-xl shadow-2xl px-5 py-4"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0 flex-1 space-y-1.5">
              <div className="flex items-center gap-2 text-xs text-amber-400 font-medium">
                <Languages className="w-3.5 h-3.5 shrink-0" />
                <span>Traducción al armenio oriental · Արևելահայերեն թարգմանություն</span>
              </div>

              {activeTranslation.wordEs && activeTranslation.wordHy && (
                <div className="flex flex-wrap items-baseline gap-2 pt-0.5">
                  <span className="text-sm font-semibold text-orange-400">
                    {activeTranslation.wordEs}
                  </span>
                  <span className="text-zinc-500">—</span>
                  <span className="text-sm font-semibold text-amber-100">
                    {activeTranslation.wordHy}
                  </span>
                </div>
              )}

              <p className="text-sm text-zinc-300 leading-snug">{activeTranslation.es}</p>
              <p className="text-base font-semibold text-white leading-snug">
                {activeTranslation.hy}
              </p>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => soundEngine.speakSpanish(activeTranslation.wordEs || activeTranslation.es)}
                className="p-2.5 rounded-lg bg-[#1E222D] hover:bg-orange-500/20 text-amber-300 border border-white/10 transition-colors cursor-pointer"
                title="Escuchar pronunciación"
              >
                <Volume2 className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  onSaveReviewWord(
                    activeTranslation.wordEs || activeTranslation.es,
                    activeTranslation.wordHy || activeTranslation.hy
                  );
                  setSavedFlag(true);
                  soundEngine.playCorrect();
                }}
                className="p-2.5 rounded-lg bg-[#1E222D] hover:bg-amber-500/20 text-zinc-200 border border-white/10 transition-colors cursor-pointer"
                title="Guardar para repasar"
              >
                {savedFlag ? <Check className="w-4 h-4 text-emerald-400" /> : <BookmarkPlus className="w-4 h-4" />}
              </button>
              <button
                type="button"
                onClick={closeTranslation}
                className="p-2.5 rounded-lg bg-[#1E222D] hover:bg-white/10 text-zinc-400 hover:text-white transition-colors cursor-pointer"
                title="Cerrar"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </TranslationContext.Provider>
  );
};

// Clickable Spanish text component: clicking ANY word or sentence opens exact Eastern Armenian translation!
export const EsText: React.FC<{
  text: string;
  hy?: string;
  className?: string;
  wordLevel?: boolean;
  as?: 'span' | 'p' | 'div';
}> = ({ text, hy, className = '', wordLevel = true, as = 'span' }) => {
  const { showTranslation } = useTranslation();

  const handleSentenceClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    const resolvedHy = hy || translateFallbackSentence(text);
    showTranslation({ es: text, hy: resolvedHy });
  };

  if (!wordLevel) {
    const Tag = as;
    return (
      <Tag
        onClick={handleSentenceClick}
        className={`es-clickable ${className}`}
        title="Haz clic para ver la traducción al armenio"
      >
        {text}
      </Tag>
    );
  }

  const tokens = text.split(/(\s+)/);
  const Tag = as;
  return (
    <Tag className={className}>
      {tokens.map((tok, idx) => {
        if (/^\s+$/.test(tok)) return <React.Fragment key={idx}>{tok}</React.Fragment>;
        return (
          <span
            key={idx}
            onClick={(e) => {
              e.stopPropagation();
              const wordHit = lookupWordArmenian(tok);
              const sentenceHy = hy || translateFallbackSentence(text);
              showTranslation({
                es: text,
                hy: sentenceHy,
                wordEs: wordHit ? cleanWordToken(tok) : undefined,
                wordHy: wordHit || undefined,
              });
            }}
            className="es-clickable rounded-xs"
            title="Haz clic para traducir al armenio"
          >
            {tok}
          </span>
        );
      })}
    </Tag>
  );
};

// ================= MANDATORY 7-BUTTON GAME CONTROL BAR =================

export interface GameControlBarProps {
  onShowAnswer: () => void;
  answerVisible: boolean;
  onHint: () => void;
  hintStep: number; // 0 = none, 1 = clue, 2 = 2 choices, 3 = full answer
  onTranslate: () => void;
  translationVisible: boolean;
  onListen: () => void;
  onHowToPlay: () => void;
  onNext: () => void;
  onSwapRoles: () => void;
}

export const GameControlBar: React.FC<GameControlBarProps> = ({
  onShowAnswer,
  answerVisible,
  onHint,
  hintStep,
  onTranslate,
  translationVisible,
  onListen,
  onHowToPlay,
  onNext,
  onSwapRoles,
}) => {
  const btnBase =
    'inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-lg text-sm font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer border';

  return (
    <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-white/10">
      <button
        type="button"
        onClick={onHint}
        className={`${btnBase} ${
          hintStep > 0
            ? 'bg-amber-500/20 text-amber-200 border-amber-500/40'
            : 'bg-[#1C1F2A] hover:bg-[#252938] text-zinc-100 border-white/10'
        }`}
      >
        <Lightbulb className="w-4 h-4 text-amber-400" />
        <span>Dame una pista{hintStep > 0 ? ` (${Math.min(hintStep, 3)}/3)` : ''}</span>
      </button>

      <button
        type="button"
        onClick={onShowAnswer}
        className={`${btnBase} ${
          answerVisible
            ? 'bg-emerald-500/20 text-emerald-200 border-emerald-500/40'
            : 'bg-[#1C1F2A] hover:bg-[#252938] text-zinc-100 border-white/10'
        }`}
      >
        <Eye className="w-4 h-4 text-emerald-400" />
        <span>Ver respuesta</span>
      </button>

      <button
        type="button"
        onClick={onTranslate}
        className={`${btnBase} ${
          translationVisible
            ? 'bg-orange-500/20 text-orange-200 border-orange-500/40'
            : 'bg-[#1C1F2A] hover:bg-[#252938] text-zinc-100 border-white/10'
        }`}
      >
        <Languages className="w-4 h-4 text-orange-400" />
        <span>Ver traducción</span>
      </button>

      <button
        type="button"
        onClick={onListen}
        className={`${btnBase} bg-[#1C1F2A] hover:bg-[#252938] text-zinc-100 border-white/10`}
      >
        <Volume2 className="w-4 h-4 text-amber-300" />
        <span>Escuchar</span>
      </button>

      <button
        type="button"
        onClick={onHowToPlay}
        className={`${btnBase} bg-[#1C1F2A] hover:bg-[#252938] text-zinc-200 border-white/10`}
      >
        <HelpCircle className="w-4 h-4 text-zinc-400" />
        <span>Cómo jugar</span>
      </button>

      <button
        type="button"
        onClick={onSwapRoles}
        className={`${btnBase} bg-[#1C1F2A] hover:bg-[#252938] text-zinc-200 border-white/10`}
      >
        <RefreshCw className="w-4 h-4 text-orange-400" />
        <span>Cambiar los papeles</span>
      </button>

      <button
        type="button"
        onClick={onNext}
        className={`${btnBase} ml-auto bg-orange-500 hover:bg-orange-400 text-black border-orange-400`}
      >
        <span>Siguiente reto</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );
};

// ================= PROGRESSIVE 3-STEP STUDENT SUPPORT PANEL =================

export const ProgressiveSupportBox: React.FC<{
  hintStep: number;
  hintEs: string;
  hintHy: string;
  choicesEs?: string[];
  answerEs: string;
  answerHy: string;
  showTranslation: boolean;
}> = ({ hintStep, hintEs, hintHy, choicesEs, answerEs, answerHy, showTranslation }) => {
  if (hintStep <= 0) return null;

  return (
    <div className="mt-4 rounded-xl bg-[#181B24] border border-amber-500/30 p-4 space-y-3">
      <div className="flex items-center gap-2 text-xs font-semibold text-amber-400">
        <Lightbulb className="w-4 h-4" />
        <span>
          {hintStep === 1 && 'Paso 1 · Pista de apoyo (sin penalización)'}
          {hintStep === 2 && 'Paso 2 · Dos opciones posibles'}
          {hintStep >= 3 && 'Paso 3 · Respuesta modelo'}
        </span>
      </div>

      <div className="text-sm text-zinc-100">
        <EsText text={hintEs} hy={hintHy} />
        {showTranslation && <p className="text-xs text-amber-300/90 mt-1">{hintHy}</p>}
      </div>

      {hintStep >= 2 && choicesEs && choicesEs.length >= 2 && (
        <div className="pt-2 border-t border-white/10">
          <p className="text-xs text-zinc-400 mb-2">
            <EsText text="Elige entre estas dos opciones:" hy="Ընտրիր այս երկու տարբերակներից․" />
          </p>
          <div className="flex flex-wrap gap-2">
            {choicesEs.slice(0, 2).map((ch, i) => (
              <span
                key={i}
                className="px-3 py-1.5 rounded-lg bg-[#232736] border border-amber-500/30 text-sm font-medium text-amber-100"
              >
                {i + 1}. <EsText text={ch} />
              </span>
            ))}
          </div>
        </div>
      )}

      {hintStep >= 3 && (
        <div className="pt-2 border-t border-white/10">
          <p className="text-xs text-emerald-400 font-semibold mb-1">Respuesta:</p>
          <p className="text-base font-bold text-white">
            <EsText text={answerEs} hy={answerHy} />
          </p>
          <p className="text-xs text-zinc-300 mt-0.5">{answerHy}</p>
        </div>
      )}
    </div>
  );
};

// ================= STUDENT SURVIVAL EXPRESSIONS TOOLBOX =================

export const SupportToolbox: React.FC = () => {
  const [open, setOpen] = useState(false);
  const { showTranslation } = useTranslation();

  return (
    <div className="rounded-xl bg-[#14161D] border border-white/10 overflow-hidden">
      <button
        type="button"
        onClick={() => {
          soundEngine.playClick();
          setOpen(!open);
        }}
        className="w-full flex items-center justify-between px-4 py-3 text-left hover:bg-white/[0.03] transition-colors cursor-pointer"
      >
        <div className="flex items-center gap-2.5">
          <MessageCircle className="w-4 h-4 text-amber-400" />
          <span className="text-sm font-semibold text-zinc-100">
            Frases útiles para hablar en clase
          </span>
          <span className="text-xs text-zinc-500 hidden sm:inline">
            · Опорные фразы / Օգնող արտահայտություններ
          </span>
        </div>
        <span className="text-xs font-medium text-amber-400 whitespace-nowrap">
          {open ? 'Ocultar' : 'Abrir frases'}
        </span>
      </button>

      {open && (
        <div className="px-4 pb-4 pt-1 flex flex-wrap gap-2 border-t border-white/5">
          {SUPPORT_EXPRESSIONS.map((item) => (
            <button
              key={item.es}
              type="button"
              onClick={() => {
                soundEngine.speakSpanish(item.es);
                showTranslation({ es: item.es, hy: item.hy });
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1D202B] hover:bg-orange-500/20 border border-white/10 hover:border-orange-500/40 text-xs sm:text-sm text-zinc-100 transition-colors cursor-pointer"
            >
              <Volume2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>{item.es}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

// ================= LIVE GAME SCOREBOARD & ARENA HEADER =================

export const GameArenaHeader: React.FC<{
  state: AppState;
  gameMeta: GameMeta;
  onBack: () => void;
  onAwardOral: (player: PlayerId) => void;
  onOpenHablamos: () => void;
}> = ({ state, gameMeta, onBack, onAwardOral, onOpenHablamos }) => {
  const [secondsLeft, setSecondsLeft] = useState(state.settings.timerSeconds);
  const [timerRunning, setTimerRunning] = useState(false);

  useEffect(() => {
    setSecondsLeft(state.settings.timerSeconds);
    setTimerRunning(false);
  }, [state.settings.timerSeconds, gameMeta.id]);

  useEffect(() => {
    if (!timerRunning || !state.settings.timerEnabled) return;
    if (secondsLeft <= 0) {
      setTimerRunning(false);
      soundEngine.playGentleTryAgain();
      return;
    }
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 6 && prev > 1) soundEngine.playTick();
        return Math.max(0, prev - 1);
      });
    }, 1000);
    return () => clearInterval(id);
  }, [timerRunning, secondsLeft, state.settings.timerEnabled]);

  const turnName =
    state.mode === 'equipo'
      ? 'EQUIPO RAZ + PROFESORA'
      : state.mode === 'vs-ordenador' && state.activeTurn === 'profesora'
      ? 'ORDENADOR'
      : state.activeTurn === 'raz'
      ? 'RAZ 7'
      : 'PROFESORA';

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#171923] hover:bg-[#222634] border border-white/10 text-sm font-medium text-zinc-200 transition-colors cursor-pointer whitespace-nowrap"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Todos los juegos</span>
          </button>
          <div>
            <div className="text-xs text-amber-400 font-medium">
              Juego {gameMeta.number} · {gameMeta.categoryLabel}
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white leading-none">
              <EsText text={gameMeta.title} hy={gameMeta.titleHy} wordLevel={false} />
            </h1>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {state.settings.timerEnabled && (
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#171923] border border-white/10">
              <Clock className="w-4 h-4 text-orange-400" />
              <span className="font-mono tabular-nums text-sm font-bold text-white">
                {String(Math.floor(secondsLeft / 60)).padStart(2, '0')}:
                {String(secondsLeft % 60).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={() => setTimerRunning((r) => !r)}
                className="text-xs px-2 py-0.5 rounded bg-orange-500/20 text-orange-300 hover:bg-orange-500/30 cursor-pointer"
              >
                {timerRunning ? 'Pausa' : 'Iniciar'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setTimerRunning(false);
                  setSecondsLeft(state.settings.timerSeconds);
                }}
                className="text-xs text-zinc-400 hover:text-white cursor-pointer"
              >
                0
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={onOpenHablamos}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/35 text-sm font-semibold text-amber-200 transition-colors cursor-pointer whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Hablamos juntos</span>
          </button>
        </div>
      </div>

      {/* Broadcast Scoreboard Strip */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 bg-[#14161D] border border-white/10 rounded-xl p-3">
        {/* RAZ 7 */}
        <div
          className={`flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg border transition-colors ${
            state.activeTurn === 'raz' && state.mode !== 'equipo'
              ? 'bg-orange-500/15 border-orange-500/50'
              : 'bg-[#191C26] border-white/5'
          }`}
        >
          <div className="flex items-center gap-3 min-w-0">
            <img
              src={state.raz.avatar}
              alt="RAZ 7"
              referrerPolicy="no-referrer"
              className="w-10 h-10 rounded-lg object-cover border border-orange-500/40 shrink-0"
            />
            <div className="min-w-0">
              <div className="text-sm font-bold text-white truncate">RAZ 7</div>
              <div className="text-xs text-zinc-400 truncate">
                {state.activeTurn === 'raz' && state.mode !== 'equipo' ? 'Turno activo' : 'Capitán'}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onAwardOral('raz')}
              className="px-2 py-1 rounded bg-orange-500/20 hover:bg-orange-500/35 text-xs font-semibold text-orange-300 cursor-pointer whitespace-nowrap"
              title="Sumar +10 puntos por hablar en español"
            >
              +10 oral
            </button>
            <span className="font-mono tabular-nums text-2xl font-bold text-orange-400">
              {state.mode === 'equipo' ? state.teamScore : state.raz.score}
            </span>
          </div>
        </div>

        {/* Center Turn / Mode Display */}
        <div className="flex flex-col items-center justify-center text-center px-3 py-2 rounded-lg bg-[#101218] border border-white/5">
          <div className="text-xs text-zinc-400">
            {state.mode === 'vs-profesora' && 'Juegos en duelo'}
            {state.mode === 'equipo' && 'Juegos en equipo'}
            {state.mode === 'vs-ordenador' && 'Juegos en solitario'}
            {state.mode === 'copa' && 'Copa de Campeones'}
          </div>
          <div className="text-sm font-bold text-amber-300 mt-0.5">
            Turno: {turnName}
          </div>
        </div>

        {/* PROFESORA / ORDENADOR */}
        <div
          className={`flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg border transition-colors ${
            state.activeTurn === 'profesora' && state.mode !== 'equipo'
              ? 'bg-amber-500/15 border-amber-500/50'
              : 'bg-[#191C26] border-white/5'
          }`}
        >
          <div className="flex items-center gap-3 min-w-0">
            <img
              src={state.profesora.avatar}
              alt="Profesora"
              referrerPolicy="no-referrer"
              className="w-10 h-10 rounded-lg object-cover border border-amber-500/40 shrink-0"
            />
            <div className="min-w-0">
              <div className="text-sm font-bold text-white truncate">
                {state.mode === 'vs-ordenador' ? 'ORDENADOR' : 'PROFESORA'}
              </div>
              <div className="text-xs text-zinc-400 truncate">
                {state.activeTurn === 'profesora' && state.mode !== 'equipo' ? 'Turno activo' : 'Entrenadora'}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onAwardOral('profesora')}
              className="px-2 py-1 rounded bg-amber-500/20 hover:bg-amber-500/35 text-xs font-semibold text-amber-300 cursor-pointer whitespace-nowrap"
              title="Sumar +10 puntos"
            >
              +10 oral
            </button>
            <span className="font-mono tabular-nums text-2xl font-bold text-amber-400">
              {state.mode === 'equipo' ? state.teamScore : state.profesora.score}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

// ================= RULES MODAL (CÓMO JUGAR) =================

export const RulesModal: React.FC<{
  gameMeta: GameMeta | null;
  onClose: () => void;
}> = ({ gameMeta, onClose }) => {
  if (!gameMeta) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-[#14161D] border border-amber-500/35 rounded-2xl shadow-2xl overflow-hidden max-h-[88vh] flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
          <div>
            <p className="text-xs text-amber-400 font-semibold">Cómo jugar · Խաղի կանոնները</p>
            <h2 className="text-2xl font-bold text-white">
              {gameMeta.title} · {gameMeta.titleHy}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg bg-[#1F2330] hover:bg-white/10 text-zinc-300 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-5">
          <div className="space-y-3">
            {gameMeta.rulesEs.map((rule, idx) => (
              <div key={idx} className="p-3.5 rounded-xl bg-[#1A1D27] border border-white/5 space-y-1">
                <p className="text-sm font-medium text-white">
                  {idx + 1}. <EsText text={rule} hy={gameMeta.rulesHy[idx]} />
                </p>
                <p className="text-xs text-amber-200/85 pl-4">{gameMeta.rulesHy[idx]}</p>
              </div>
            ))}
          </div>

          <div className="p-4 rounded-xl bg-orange-500/10 border border-orange-500/30 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-orange-300">Ejemplo · Օրինակ</span>
              <button
                type="button"
                onClick={() => soundEngine.speakSpanish(gameMeta.exampleEs)}
                className="inline-flex items-center gap-1 text-xs text-amber-300 hover:text-amber-200 cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" /> Escuchar
              </button>
            </div>
            <p className="text-sm font-medium text-white">
              <EsText text={gameMeta.exampleEs} hy={gameMeta.exampleHy} />
            </p>
            <p className="text-xs text-zinc-300">{gameMeta.exampleHy}</p>
          </div>
        </div>

        <div className="px-6 py-4 border-t border-white/10 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-lg bg-orange-500 hover:bg-orange-400 text-black font-bold text-sm cursor-pointer"
          >
            ¡Entendido, a jugar!
          </button>
        </div>
      </div>
    </div>
  );
};

// ================= HABLAMOS JUNTOS (POST-GAME CONVERSATION PRACTICE) =================

export const HablamosJuntosModal: React.FC<{
  open: boolean;
  gameTitle: string;
  onClose: () => void;
  onAwardSpeaking: (player: PlayerId, pts: number) => void;
}> = ({ open, gameTitle, onClose, onAwardSpeaking }) => {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [showExamples, setShowExamples] = useState(false);

  if (!open) return null;

  const item = HABLAMOS_JUNTOS_DECK[selectedIdx % HABLAMOS_JUNTOS_DECK.length];

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-3xl bg-[#14161D] border border-amber-500/40 rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#181B25]">
          <div>
            <p className="text-xs font-semibold text-amber-400">
              HABLAMOS JUNTOS · Միասին խոսում ենք · {gameTitle}
            </p>
            <h2 className="text-2xl font-bold text-white">
              Práctica oral después de la ronda
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg bg-[#232736] hover:bg-white/10 text-zinc-300 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-5">
          {/* Question selector tabs */}
          <div className="flex flex-wrap gap-2">
            {HABLAMOS_JUNTOS_DECK.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setSelectedIdx(idx);
                  setShowExamples(false);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  selectedIdx === idx
                    ? 'bg-orange-500 text-black'
                    : 'bg-[#1D202C] text-zinc-300 hover:bg-[#262A3A]'
                }`}
              >
                Pregunta {idx + 1}
              </button>
            ))}
          </div>

          {/* Main question */}
          <div className="p-5 rounded-xl bg-[#1B1E29] border border-white/10 space-y-3">
            <div className="flex items-start justify-between gap-4">
              <p className="text-xl sm:text-2xl font-bold text-white">
                <EsText text={item.questionEs} hy={item.questionHy} />
              </p>
              <button
                type="button"
                onClick={() => soundEngine.speakSpanish(item.questionEs)}
                className="p-2.5 rounded-lg bg-orange-500/20 hover:bg-orange-500/30 text-orange-300 shrink-0 cursor-pointer"
                title="Escuchar pregunta"
              >
                <Volume2 className="w-5 h-5" />
              </button>
            </div>
            <p className="text-sm text-amber-300/90">{item.questionHy}</p>

            {/* Keywords */}
            <div className="pt-2 border-t border-white/10 flex flex-wrap items-center gap-2 text-xs text-zinc-300">
              <span className="text-zinc-400 font-medium">Palabras clave:</span>
              {item.keywords.map((kw, i) => (
                <span key={i} className="px-2.5 py-1 rounded bg-[#252938] text-amber-200">
                  <EsText text={kw.es} hy={kw.hy} wordLevel={false} /> ({kw.hy})
                </span>
              ))}
            </div>

            {/* Sentence starter */}
            <div className="p-3 rounded-lg bg-[#12141B] border border-amber-500/25">
              <p className="text-xs text-zinc-400 mb-1">Empieza así · Սկսիր այսպես․</p>
              <p className="text-sm font-semibold text-amber-200">
                <EsText text={item.starterEs} hy={item.starterHy} />
              </p>
            </div>
          </div>

          {/* Toggle model answers */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setShowExamples((v) => !v);
              }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#202432] hover:bg-[#2A2F42] border border-white/10 text-sm font-semibold text-white cursor-pointer"
            >
              <Eye className="w-4 h-4 text-emerald-400" />
              <span>{showExamples ? 'Ocultar ejemplos' : 'Ver ejemplos de respuesta'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                onAwardSpeaking('raz', 15);
                soundEngine.playCorrect();
              }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-orange-500/20 hover:bg-orange-500/30 border border-orange-500/40 text-sm font-semibold text-orange-200 cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>+15 puntos a RAZ 7 por hablar</span>
            </button>

            <button
              type="button"
              onClick={() => {
                onAwardSpeaking('profesora', 15);
                soundEngine.playCorrect();
              }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-sm font-semibold text-amber-200 cursor-pointer"
            >
              <Trophy className="w-4 h-4" />
              <span>+15 puntos a Profesora</span>
            </button>
          </div>

          {showExamples && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3.5 rounded-xl bg-[#1A1D27] border border-white/10 space-y-1.5">
                <p className="text-xs font-semibold text-emerald-400">Respuesta corta</p>
                <p className="text-sm text-white">
                  <EsText text={item.shortAnswerEs} hy={item.shortAnswerHy} />
                </p>
                <p className="text-xs text-zinc-400">{item.shortAnswerHy}</p>
              </div>

              <div className="p-3.5 rounded-xl bg-[#1A1D27] border border-white/10 space-y-1.5">
                <p className="text-xs font-semibold text-orange-400">Respuesta completa</p>
                <p className="text-sm text-white">
                  <EsText text={item.fullAnswerEs} hy={item.fullAnswerHy} />
                </p>
                <p className="text-xs text-zinc-400">{item.fullAnswerHy}</p>
              </div>

              <div className="p-3.5 rounded-xl bg-[#1A1D27] border border-amber-500/25 space-y-1.5">
                <p className="text-xs font-semibold text-amber-300">Respuesta de la profesora</p>
                <p className="text-sm text-white">
                  <EsText text={item.teacherAnswerEs} hy={item.teacherAnswerHy} />
                </p>
                <p className="text-xs text-zinc-400">{item.teacherAnswerHy}</p>
              </div>
            </div>
          )}
        </div>

        <div className="px-6 py-4 border-t border-white/10 flex items-center justify-between">
          <button
            type="button"
            onClick={() => {
              setSelectedIdx((i) => (i + 1) % HABLAMOS_JUNTOS_DECK.length);
              setShowExamples(false);
            }}
            className="text-sm font-semibold text-amber-300 hover:text-amber-200 cursor-pointer"
          >
            Siguiente pregunta de conversación →
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-lg bg-orange-500 hover:bg-orange-400 text-black font-bold text-sm cursor-pointer"
          >
            Continuar campeonato
          </button>
        </div>
      </div>
    </div>
  );
};
