import React, { useState, useMemo, useEffect } from 'react';
import {
  Volume2,
  Eye,
  EyeOff,
  CheckCircle2,
  Search,
  ShoppingBag,
  Sparkles,
  Shuffle,
  Lock,
} from 'lucide-react';
import { GameComponentProps } from './types';
import {
  MEMORY_DECKS,
  SHOP_ITEMS,
  SHOP_DIALOGUES,
  DETECTIVE_CASES,
  FORBIDDEN_CARDS,
  EXPLANATION_FRAMES,
} from './dataGamesPart2';
import { BLITZ_QUESTIONS } from './dataBlitzClues';
import { numberToSpanish, numberToArmenian } from './dictionary';
import { randomEncouragement } from './dataSpecialGames';
import { soundEngine } from './sound';
import { EsText, GameControlBar, ProgressiveSupportBox } from './uiShared';

// ================= GAME 10: MEMORY BATTLE =================
interface MemoryCardTile {
  uid: string;
  pairId: string;
  label: string;
  speak: string;
  hy: string;
}

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const GameMemoryBattle: React.FC<GameComponentProps> = ({
  state,
  onAwardPoints,
  onSwapRoles,
  onFinishRound,
  onOpenRules,
}) => {
  const [deckIdx, setDeckIdx] = useState(0);
  const deck = MEMORY_DECKS[deckIdx];

  const buildCards = (dIdx: number): MemoryCardTile[] => {
    const selectedPairs = shuffleArray(MEMORY_DECKS[dIdx].pairs).slice(0, 6);
    const tiles: MemoryCardTile[] = [];
    selectedPairs.forEach((p) => {
      tiles.push({ uid: `${p.id}-a`, pairId: p.id, label: p.aEs, speak: p.speak, hy: p.hy });
      tiles.push({ uid: `${p.id}-b`, pairId: p.id, label: p.bEs, speak: p.speak, hy: p.hy });
    });
    return shuffleArray(tiles);
  };

  const [cards, setCards] = useState<MemoryCardTile[]>(() => buildCards(0));
  const [flipped, setFlipped] = useState<string[]>([]);
  const [matched, setMatched] = useState<string[]>([]);
  const [razPairs, setRazPairs] = useState(0);
  const [profPairs, setProfPairs] = useState(0);
  const [lastMatched, setLastMatched] = useState<{ speak: string; hy: string } | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [showTranslation, setShowTranslation] = useState(false);
  const [hintStep, setHintStep] = useState(0);
  const [locked, setLocked] = useState(false);

  const restartDeck = (newDeckIdx = deckIdx) => {
    setDeckIdx(newDeckIdx);
    setCards(buildCards(newDeckIdx));
    setFlipped([]);
    setMatched([]);
    setRazPairs(0);
    setProfPairs(0);
    setLastMatched(null);
    setShowAnswer(false);
    setHintStep(0);
    setLocked(false);
  };

  const handleCardClick = (tile: MemoryCardTile) => {
    if (locked || flipped.includes(tile.uid) || matched.includes(tile.pairId)) return;
    soundEngine.playClick();
    const nextFlipped = [...flipped, tile.uid];
    setFlipped(nextFlipped);

    if (nextFlipped.length === 2) {
      setLocked(true);
      const first = cards.find((c) => c.uid === nextFlipped[0])!;
      const second = cards.find((c) => c.uid === nextFlipped[1])!;
      if (first.pairId === second.pairId) {
        soundEngine.playCorrect();
        const nextMatched = [...matched, first.pairId];
        setMatched(nextMatched);
        setLastMatched({ speak: first.speak, hy: first.hy });
        soundEngine.speakSpanish(first.speak);

        if (state.activeTurn === 'raz' || state.mode === 'equipo') {
          setRazPairs((p) => p + 1);
        } else {
          setProfPairs((p) => p + 1);
        }
        onAwardPoints(
          state.mode === 'equipo' ? 'equipo' : state.activeTurn,
          15,
          `¡Pareja encontrada: ${first.speak}!`,
          `Զույգը գտնվեց՝ ${first.hy}`
        );

        setTimeout(() => {
          setFlipped([]);
          setLocked(false);
          if (nextMatched.length === 6) {
            soundEngine.playGoal();
          }
        }, 650);
      } else {
        setTimeout(() => {
          setFlipped([]);
          setLocked(false);
          if (state.mode === 'vs-profesora') onSwapRoles();
        }, 900);
      }
    }
  };

  // Highlight one unmatched pair if hint is requested
  const hintPairId = useMemo(() => {
    const remaining = cards.find((c) => !matched.includes(c.pairId));
    return remaining ? remaining.pairId : null;
  }, [cards, matched]);

  return (
    <div className="space-y-5">
      {/* Deck selector */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-[#14161D] border border-white/10 rounded-xl p-3">
        <div className="flex flex-wrap gap-1.5">
          {MEMORY_DECKS.map((d, i) => (
            <button
              key={d.id}
              type="button"
              onClick={() => {
                soundEngine.playClick();
                restartDeck(i);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold cursor-pointer ${
                i === deckIdx ? 'bg-orange-500 text-black' : 'bg-[#1D202C] text-zinc-300 hover:bg-[#272B3B]'
              }`}
            >
              {d.titleEs}
            </button>
          ))}
        </div>
        <div className="font-mono text-xs text-amber-300 tabular-nums">
          Parejas: {matched.length} / 6 · RAZ {razPairs} — PROF {profPairs}
        </div>
      </div>

      <div className="bg-[#14161D] border border-white/10 rounded-2xl p-6 space-y-5">
        {lastMatched && (
          <div className="p-4 rounded-xl bg-emerald-500/15 border border-emerald-500/35 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-emerald-300">
                ¡Pareja encontrada! Ahora pronuncia la palabra en voz alta:
              </p>
              <p className="text-xl font-extrabold text-white">
                <EsText text={lastMatched.speak} hy={lastMatched.hy} /> — {lastMatched.hy}
              </p>
            </div>
            <button
              type="button"
              onClick={() => soundEngine.speakSpanish(lastMatched.speak)}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-emerald-500/20 text-emerald-200 font-semibold text-xs cursor-pointer"
            >
              <Volume2 className="w-4 h-4" /> Escuchar y repetir
            </button>
          </div>
        )}

        {matched.length === 6 && (
          <div className="p-4 rounded-xl bg-amber-500/20 border border-amber-400/50 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-lg font-extrabold text-amber-200">
                🏆 ¡Tablero completado! ¡Excelente memoria!
              </p>
              <p className="text-xs text-zinc-200">Հիշողության մենամարտը ավարտված է։</p>
            </div>
            <button
              type="button"
              onClick={() => onFinishRound(razPairs * 15, profPairs * 15)}
              className="px-4 py-2 rounded-lg bg-amber-400 text-black font-bold text-xs cursor-pointer"
            >
              Pasar a Hablamos Juntos
            </button>
          </div>
        )}

        {/* 12-card Memory Grid */}
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
          {cards.map((tile) => {
            const isUp = flipped.includes(tile.uid) || matched.includes(tile.pairId) || showAnswer;
            const isMatched = matched.includes(tile.pairId);
            const isHintGlow = hintStep > 0 && tile.pairId === hintPairId && !isMatched;
            return (
              <button
                key={tile.uid}
                type="button"
                onClick={() => handleCardClick(tile)}
                className={`h-24 sm:h-28 rounded-xl border-2 p-2 flex flex-col items-center justify-center text-center transition-all cursor-pointer ${
                  isMatched
                    ? 'bg-emerald-500/15 border-emerald-500/45 text-emerald-100'
                    : isUp
                    ? 'bg-[#222738] border-orange-400 text-white scale-[1.02]'
                    : isHintGlow
                    ? 'bg-[#1D202C] border-amber-400 text-amber-300'
                    : 'bg-[#191C26] hover:bg-[#222636] border-white/10 text-zinc-400'
                }`}
              >
                {isUp ? (
                  <>
                    <span className="text-base sm:text-xl font-extrabold leading-tight">
                      {tile.label}
                    </span>
                    {showTranslation && (
                      <span className="text-[11px] text-amber-300 mt-1">{tile.hy}</span>
                    )}
                  </>
                ) : (
                  <span className="font-display text-2xl font-extrabold text-orange-500/50">
                    RAZ 7
                  </span>
                )}
              </button>
            );
          })}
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
          onListen={() => soundEngine.speakSpanish(lastMatched ? lastMatched.speak : deck.titleEs)}
          onHowToPlay={onOpenRules}
          onNext={() => {
            soundEngine.playClick();
            restartDeck((deckIdx + 1) % MEMORY_DECKS.length);
          }}
          onSwapRoles={onSwapRoles}
        />
      </div>
    </div>
  );
};

// ================= GAME 11: EL PRECIO JUSTO =================
export const GamePrecioJusto: React.FC<GameComponentProps> = ({
  state,
  onAwardPoints,
  onSwapRoles,
  onFinishRound,
  onOpenRules,
}) => {
  const [itemIdx, setItemIdx] = useState(0);
  const [customPrice, setCustomPrice] = useState<number | null>(null);
  const [customInput, setCustomInput] = useState('');
  const [showCustomForm, setShowCustomForm] = useState(false);
  const [guess, setGuess] = useState('');
  const [attempts, setAttempts] = useState<{ price: number; msgEs: string; msgHy: string }[]>([]);
  const [solved, setSolved] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);
  const [showTranslation, setShowTranslation] = useState(false);
  const [hintStep, setHintStep] = useState(0);

  const item = SHOP_ITEMS[itemIdx % SHOP_ITEMS.length];
  const targetPrice = customPrice ?? item.price;

  const nextItem = () => {
    setItemIdx((i) => (i + 1) % SHOP_ITEMS.length);
    setCustomPrice(null);
    setGuess('');
    setAttempts([]);
    setSolved(false);
    setShowAnswer(false);
    setHintStep(0);
  };

  const submitGuess = (e: React.FormEvent) => {
    e.preventDefault();
    const g = parseInt(guess, 10);
    if (isNaN(g) || g <= 0) return;
    setGuess('');

    if (g === targetPrice) {
      soundEngine.playGoal();
      setSolved(true);
      setShowAnswer(true);
      setAttempts((a) => [
        { price: g, msgEs: '¡Has acertado! ¡Es el precio justo!', msgHy: 'Գուշակեցի՛ր։ Ճիշտ գինն է։' },
        ...a,
      ]);
      onAwardPoints(
        state.mode === 'equipo' ? 'equipo' : state.activeTurn,
        30,
        '¡Precio justo acertado!',
        'Ճիշտ գինը գուշակեցիր։'
      );
      soundEngine.speakSpanish(`¡Has acertado! Cuesta ${numberToSpanish(targetPrice)} euros.`);
    } else if (g < targetPrice) {
      soundEngine.playHint();
      setAttempts((a) => [
        { price: g, msgEs: 'Es más caro. Cuesta más.', msgHy: 'Ավելի թանկ է։ Ավելի շատ արժե։' },
        ...a,
      ]);
      soundEngine.speakSpanish('Es más caro. Cuesta más.');
    } else {
      soundEngine.playHint();
      setAttempts((a) => [
        { price: g, msgEs: 'Es más barato. Cuesta menos.', msgHy: 'Ավելի էժան է։ Ավելի քիչ արժե։' },
        ...a,
      ]);
      soundEngine.speakSpanish('Es más barato. Cuesta menos.');
    }
  };

  const choices = [`${targetPrice} € (${numberToSpanish(targetPrice)})`, `${targetPrice + 15} €`];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
      <div className="lg:col-span-7 bg-[#14161D] border border-white/10 rounded-2xl p-6 space-y-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 rounded-2xl bg-[#1C202D] border border-amber-500/35 flex items-center justify-center text-4xl shrink-0">
              {item.emoji}
            </div>
            <div>
              <p className="text-xs font-semibold text-amber-400">
                <ShoppingBag className="w-3.5 h-3.5 inline mr-1" />
                {item.categoryEs} · {item.categoryHy}
              </p>
              <h2 className="text-2xl font-bold text-white mt-0.5">
                <EsText text={item.nameEs} hy={item.nameHy} />
              </h2>
              {showTranslation && <p className="text-sm text-amber-300">{item.nameHy}</p>}
              <p className="text-xs text-zinc-400 mt-1">
                Rango aproximado: {item.minRange} € – {item.maxRange} €
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowCustomForm((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1D202C] hover:bg-[#272B3B] text-xs font-semibold text-amber-200 border border-white/10 cursor-pointer shrink-0"
          >
            <Lock className="w-3.5 h-3.5" /> Precio secreto
          </button>
        </div>

        {showCustomForm && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const val = parseInt(customInput, 10);
              if (!isNaN(val) && val > 0) {
                setCustomPrice(val);
                setCustomInput('');
                setShowCustomForm(false);
                setAttempts([]);
                setSolved(false);
                setShowAnswer(false);
                soundEngine.playCorrect();
                onSwapRoles();
              }
            }}
            className="flex flex-wrap gap-2 p-3.5 rounded-xl bg-[#1A1D28] border border-amber-500/35"
          >
            <input
              type="password"
              inputMode="numeric"
              value={customInput}
              onChange={(e) => setCustomInput(e.target.value)}
              placeholder="Escribe precio secreto (€)"
              className="flex-1 px-3 py-2 rounded-lg bg-[#0D0F14] border border-white/15 text-sm text-white"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-orange-500 text-black font-bold text-xs cursor-pointer"
            >
              Guardar y pasar turno
            </button>
          </form>
        )}

        <form onSubmit={submitGuess} className="flex flex-wrap gap-3">
          <input
            type="number"
            min={1}
            max={1000}
            value={guess}
            onChange={(e) => setGuess(e.target.value)}
            placeholder="¿Cuánto cuesta? Escribe el precio en €..."
            className="flex-1 min-w-[200px] px-4 py-3 rounded-xl bg-[#0D0F14] border border-white/15 text-lg font-mono text-white focus:outline-none focus:border-orange-500"
          />
          <button
            type="submit"
            className="px-6 py-3 rounded-xl bg-orange-500 hover:bg-orange-400 text-black font-bold text-sm cursor-pointer"
          >
            Decir precio
          </button>
        </form>

        {guess && !isNaN(Number(guess)) && Number(guess) <= 1000 && Number(guess) > 0 && (
          <p className="text-xs text-zinc-300">
            En español: <strong className="text-amber-300">¿Cuesta {numberToSpanish(Number(guess))} euros?</strong>
          </p>
        )}

        {showAnswer && (
          <div className="p-4 rounded-xl bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-between">
            <div>
              <p className="text-xs text-emerald-300 font-semibold">Precio justo:</p>
              <p className="text-2xl font-extrabold text-white tabular-nums">
                {targetPrice} € — {numberToSpanish(targetPrice)} euros
              </p>
              <p className="text-xs text-zinc-200">{numberToArmenian(targetPrice)} եվրո</p>
            </div>
            {solved && (
              <button
                type="button"
                onClick={() => onFinishRound(30, 0)}
                className="px-3.5 py-2 rounded-lg bg-amber-400 text-black font-bold text-xs cursor-pointer"
              >
                Hablamos juntos
              </button>
            )}
          </div>
        )}

        {attempts.length > 0 && (
          <div className="space-y-2 max-h-44 overflow-y-auto">
            {attempts.map((a, i) => (
              <div
                key={i}
                className="flex items-center justify-between gap-3 px-3.5 py-2 rounded-lg bg-[#1A1D28] border border-white/5 text-sm"
              >
                <span className="font-mono font-bold text-orange-400 tabular-nums">{a.price} €</span>
                <span className="flex-1 text-zinc-100">
                  <EsText text={a.msgEs} hy={a.msgHy} />
                </span>
              </div>
            ))}
          </div>
        )}

        <ProgressiveSupportBox
          hintStep={hintStep}
          hintEs={item.hintEs}
          hintHy={item.hintHy}
          choicesEs={choices}
          answerEs={`${numberToSpanish(targetPrice)} euros (${targetPrice} €)`}
          answerHy={`${numberToArmenian(targetPrice)} եվրո`}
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
          onListen={() => soundEngine.speakSpanish(`¿Cuánto cuesta ${item.nameEs}?`)}
          onHowToPlay={onOpenRules}
          onNext={() => {
            soundEngine.playClick();
            nextItem();
          }}
          onSwapRoles={onSwapRoles}
        />
      </div>

      {/* Dialogue Guide */}
      <div className="lg:col-span-5 bg-[#14161D] border border-white/10 rounded-2xl p-5 space-y-3">
        <h3 className="text-base font-bold text-amber-300">
          <EsText text="Diálogo: comprador y vendedor" hy="Երկխոսություն՝ գնորդ և վաճառող" wordLevel={false} />
        </h3>
        <div className="space-y-2">
          {SHOP_DIALOGUES.map((line, i) => (
            <div
              key={i}
              className="flex items-center justify-between gap-2 p-3 rounded-xl bg-[#1A1D28] border border-white/5"
            >
              <div>
                <p className="text-sm font-medium text-white">
                  <EsText text={line.es} hy={line.hy} />
                </p>
                {showTranslation && <p className="text-xs text-amber-300 mt-0.5">{line.hy}</p>}
              </div>
              <button
                type="button"
                onClick={() => soundEngine.speakSpanish(line.es)}
                className="p-1.5 rounded bg-white/5 hover:bg-orange-500/20 text-amber-300 cursor-pointer shrink-0"
              >
                <Volume2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ================= GAME 12: EL DETECTIVE =================
export const GameElDetective: React.FC<GameComponentProps> = ({
  state,
  onAwardPoints,
  onSwapRoles,
  onFinishRound,
  onOpenRules,
}) => {
  const [caseIdx, setCaseIdx] = useState(0);
  const [openedClues, setOpenedClues] = useState(1);
  const [showAnswer, setShowAnswer] = useState(false);
  const [showTranslation, setShowTranslation] = useState(false);
  const [hintStep, setHintStep] = useState(0);

  const curCase = DETECTIVE_CASES[caseIdx % DETECTIVE_CASES.length];

  const selectCase = (idx: number) => {
    setCaseIdx(idx);
    setOpenedClues(1);
    setShowAnswer(false);
    setHintStep(0);
  };

  return (
    <div className="space-y-5">
      {/* 6 Case Tabs */}
      <div className="flex flex-wrap gap-1.5 bg-[#14161D] border border-white/10 rounded-xl p-3">
        {DETECTIVE_CASES.map((c, i) => (
          <button
            key={c.id}
            type="button"
            onClick={() => {
              soundEngine.playClick();
              selectCase(i);
            }}
            className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold cursor-pointer ${
              i === caseIdx ? 'bg-orange-500 text-black' : 'bg-[#1D202C] text-zinc-300 hover:bg-[#272B3B]'
            }`}
          >
            {i + 1}. {c.titleEs}
          </button>
        ))}
      </div>

      <div className="bg-[#14161D] border border-white/10 rounded-2xl p-6 space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-amber-400">
              <Search className="w-3.5 h-3.5 inline mr-1" />
              Expediente #{caseIdx + 1} · {curCase.titleHy}
            </p>
            <h2 className="text-2xl font-bold text-white mt-0.5">
              <EsText text={curCase.titleEs} hy={curCase.titleHy} />
            </h2>
          </div>
          {openedClues < curCase.cluesEs.length && (
            <button
              type="button"
              onClick={() => {
                soundEngine.playHint();
                setOpenedClues((n) => Math.min(curCase.cluesEs.length, n + 1));
              }}
              className="px-3.5 py-2 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/35 text-xs font-semibold text-amber-200 cursor-pointer"
            >
              Abrir siguiente pista ({openedClues}/{curCase.cluesEs.length})
            </button>
          )}
        </div>

        {/* Story Box */}
        <div className="p-5 rounded-xl bg-[#1A1D28] border border-white/10 space-y-2">
          <p className="text-base sm:text-lg text-white leading-relaxed">
            <EsText text={curCase.storyEs} hy={curCase.storyHy} />
          </p>
          {showTranslation && <p className="text-sm text-amber-300 pt-1">{curCase.storyHy}</p>}
        </div>

        {/* Clues & Discussion Questions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2.5">
            <h3 className="text-sm font-bold text-orange-400">Pistas descubiertas</h3>
            {curCase.cluesEs.slice(0, openedClues).map((cl, idx) => (
              <div key={idx} className="p-3.5 rounded-xl bg-[#1A1D28] border border-amber-500/20 space-y-1">
                <p className="text-sm text-zinc-100">
                  <EsText text={cl} hy={curCase.cluesHy[idx]} />
                </p>
                {showTranslation && <p className="text-xs text-amber-300">{curCase.cluesHy[idx]}</p>}
              </div>
            ))}
          </div>

          <div className="space-y-2.5">
            <h3 className="text-sm font-bold text-amber-300">Preguntas para discutir</h3>
            {curCase.questionsEs.map((q, idx) => (
              <div key={idx} className="p-3.5 rounded-xl bg-[#1A1D28] border border-white/5 flex items-start justify-between gap-2">
                <div>
                  <p className="text-sm font-medium text-white">
                    {idx + 1}. <EsText text={q} hy={curCase.questionsHy[idx]} />
                  </p>
                  {showTranslation && <p className="text-xs text-zinc-400 mt-0.5">{curCase.questionsHy[idx]}</p>}
                </div>
                <button
                  type="button"
                  onClick={() => soundEngine.speakSpanish(q)}
                  className="text-zinc-400 hover:text-amber-300 cursor-pointer shrink-0"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => {
              soundEngine.playGoal();
              setShowAnswer(true);
              setOpenedClues(curCase.cluesEs.length);
              onAwardPoints('equipo', 35, `¡Misterio resuelto: ${curCase.titleEs}!`, 'Առեղծվածը բացահայտված է։');
            }}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-sm font-bold text-emerald-200 cursor-pointer"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>¡Caso resuelto! Ver solución (+35)</span>
          </button>

          <button
            type="button"
            onClick={() => onFinishRound(30, 30)}
            className="px-4 py-3 rounded-xl bg-[#1D202C] hover:bg-[#272B3B] border border-white/10 text-sm font-semibold text-amber-200 cursor-pointer"
          >
            Hablamos juntos
          </button>
        </div>

        {showAnswer && (
          <div className="p-5 rounded-xl bg-emerald-500/15 border border-emerald-500/40 space-y-1.5">
            <p className="text-xs font-bold text-emerald-300">Solución secreta del caso:</p>
            <p className="text-lg font-bold text-white">
              <EsText text={curCase.solutionEs} hy={curCase.solutionHy} />
            </p>
            <p className="text-sm text-amber-200">{curCase.solutionHy}</p>
          </div>
        )}

        <ProgressiveSupportBox
          hintStep={hintStep}
          hintEs={curCase.cluesEs[curCase.cluesEs.length - 1]}
          hintHy={curCase.cluesHy[curCase.cluesHy.length - 1]}
          answerEs={curCase.solutionEs}
          answerHy={curCase.solutionHy}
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
            setOpenedClues(curCase.cluesEs.length);
            setHintStep((s) => Math.min(3, s + 1));
          }}
          hintStep={hintStep}
          onTranslate={() => {
            soundEngine.playClick();
            setShowTranslation((v) => !v);
          }}
          translationVisible={showTranslation}
          onListen={() => soundEngine.speakSpanish(curCase.storyEs)}
          onHowToPlay={onOpenRules}
          onNext={() => {
            soundEngine.playClick();
            selectCase((caseIdx + 1) % DETECTIVE_CASES.length);
          }}
          onSwapRoles={onSwapRoles}
        />
      </div>
    </div>
  );
};

// ================= GAME 13: PALABRAS PROHIBIDAS =================
export const GamePalabrasProhibidas: React.FC<GameComponentProps> = ({
  state,
  onAwardPoints,
  onSwapRoles,
  onFinishRound,
  onOpenRules,
}) => {
  const [idx, setIdx] = useState(0);
  const [cardVisible, setCardVisible] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);
  const [showTranslation, setShowTranslation] = useState(false);
  const [hintStep, setHintStep] = useState(0);

  const card = FORBIDDEN_CARDS[idx % FORBIDDEN_CARDS.length];

  const nextCard = () => {
    setIdx((i) => (i + 1) % FORBIDDEN_CARDS.length);
    setCardVisible(false);
    setShowAnswer(false);
    setHintStep(0);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
      <div className="lg:col-span-7 bg-[#14161D] border border-white/10 rounded-2xl p-6 space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-amber-400">
              Explica ahora: {state.activeTurn === 'raz' ? 'RAZ 7' : 'PROFESORA'}
            </p>
            <h2 className="text-2xl font-bold text-white">
              <EsText text="Explica la palabra sin decir las prohibidas" hy="Բացատրիր բառը՝ առանց արգելված բառերը ասելու" />
            </h2>
          </div>
          <span className="font-mono text-xs text-zinc-400">
            Tarjeta #{(idx % FORBIDDEN_CARDS.length) + 1}/{FORBIDDEN_CARDS.length}
          </span>
        </div>

        {/* Secret Word Box */}
        <div className="p-6 rounded-2xl bg-[#1A1D28] border border-orange-500/35 text-center space-y-4">
          {cardVisible || showAnswer ? (
            <>
              <p className="text-xs font-semibold text-orange-400">Palabra secreta:</p>
              <p className="text-4xl font-display font-extrabold tracking-wide text-white">
                <EsText text={card.wordEs} hy={card.wordHy} wordLevel={false} />
              </p>
              {showTranslation && <p className="text-sm text-amber-300">{card.wordHy}</p>}

              <div className="pt-3 border-t border-white/10">
                <p className="text-xs font-semibold text-red-400 mb-2">
                  Palabras prohibidas (¡NO las digas!):
                </p>
                <div className="flex flex-wrap justify-center gap-2">
                  {card.forbiddenEs.map((fw, i) => (
                    <span
                      key={fw}
                      className="px-3 py-1.5 rounded-lg bg-red-500/15 border border-red-500/35 text-sm font-bold text-red-200"
                    >
                      <EsText text={fw} hy={card.forbiddenHy[i]} wordLevel={false} />
                    </span>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <div className="py-6 space-y-2">
              <EyeOff className="w-10 h-10 text-zinc-500 mx-auto" />
              <p className="text-sm text-zinc-300">
                Solo quien explica debe mirar la palabra secreta.
              </p>
            </div>
          )}

          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setCardVisible((v) => !v);
            }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#252A3B] hover:bg-[#2F354A] text-xs font-bold text-amber-200 cursor-pointer"
          >
            {cardVisible ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            <span>{cardVisible ? 'Ocultar tarjeta' : 'Ver mi palabra secreta'}</span>
          </button>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => {
              soundEngine.playCorrect();
              setShowAnswer(true);
              onAwardPoints('equipo', 25, `¡Palabra adivinada: ${card.wordEs}!`, `Բառը գուշակվեց՝ ${card.wordHy}`);
              soundEngine.speakSpanish(`¡Excelente! La palabra es ${card.wordEs}`);
            }}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-sm font-bold text-emerald-200 cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            <span>¡Adivinada! (+25 puntos)</span>
          </button>

          <button
            type="button"
            onClick={() => onFinishRound(25, 25)}
            className="px-4 py-3 rounded-xl bg-[#1D202C] hover:bg-[#272B3B] border border-white/10 text-sm font-semibold text-amber-200 cursor-pointer"
          >
            Hablamos juntos
          </button>
        </div>

        <ProgressiveSupportBox
          hintStep={hintStep}
          hintEs={`Ejemplo para explicar: «${card.sampleClueEs}»`}
          hintHy={`Բացատրության օրինակ․ «${card.sampleClueHy}»`}
          choicesEs={[card.wordEs, FORBIDDEN_CARDS[(idx + 3) % FORBIDDEN_CARDS.length].wordEs]}
          answerEs={`${card.wordEs} (${card.wordHy})`}
          answerHy={card.wordHy}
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
          onListen={() => soundEngine.speakSpanish(card.sampleClueEs)}
          onHowToPlay={onOpenRules}
          onNext={() => {
            soundEngine.playClick();
            nextCard();
            onSwapRoles();
          }}
          onSwapRoles={onSwapRoles}
        />
      </div>

      {/* Helpful Explanation Structures */}
      <div className="lg:col-span-5 bg-[#14161D] border border-white/10 rounded-2xl p-5 space-y-3">
        <h3 className="text-base font-bold text-amber-300">
          <EsText text="Estructuras útiles para explicar" hy="Օգտակար կաղապարներ բացատրելու համար" wordLevel={false} />
        </h3>
        <div className="space-y-2">
          {EXPLANATION_FRAMES.map((fr, i) => (
            <div
              key={i}
              className="flex items-center justify-between gap-2 p-3 rounded-xl bg-[#1A1D28] border border-white/5"
            >
              <div>
                <p className="text-sm font-medium text-white">
                  <EsText text={fr.es} hy={fr.hy} />
                </p>
                {showTranslation && <p className="text-xs text-amber-300 mt-0.5">{fr.hy}</p>}
              </div>
              <button
                type="button"
                onClick={() => soundEngine.speakSpanish(fr.es)}
                className="p-1.5 rounded bg-white/5 hover:bg-orange-500/20 text-amber-300 cursor-pointer shrink-0"
              >
                <Volume2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ================= GAME 14: PREGUNTAS RÁPIDAS (155 QUESTIONS) =================
export const GamePreguntasRapidas: React.FC<GameComponentProps> = ({
  state,
  onAwardPoints,
  onSwapRoles,
  onFinishRound,
  onOpenRules,
}) => {
  const categories = useMemo(() => {
    const set = new Set<string>(['Todas']);
    BLITZ_QUESTIONS.forEach((q) => set.add(q.categoryEs));
    return Array.from(set);
  }, []);

  const [cat, setCat] = useState('Todas');
  const pool = useMemo(
    () => (cat === 'Todas' ? BLITZ_QUESTIONS : BLITZ_QUESTIONS.filter((q) => q.categoryEs === cat)),
    [cat]
  );
  const [idx, setIdx] = useState(0);
  const [answeredCount, setAnsweredCount] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [showTranslation, setShowTranslation] = useState(false);
  const [hintStep, setHintStep] = useState(0);

  // Local optional rapid timer
  const [blitzTimerOn, setBlitzTimerOn] = useState(false);
  const [secs, setSecs] = useState(20);

  useEffect(() => {
    if (!blitzTimerOn || secs <= 0) return;
    const t = window.setInterval(() => setSecs((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, [blitzTimerOn, secs]);

  const q = pool[idx % pool.length];

  const goNext = (random = false) => {
    if (random) {
      setIdx(Math.floor(Math.random() * pool.length));
    } else {
      setIdx((i) => (i + 1) % pool.length);
    }
    setShowAnswer(false);
    setHintStep(0);
    setSecs(20);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 bg-[#14161D] border border-white/10 rounded-xl p-3">
        <div className="flex flex-wrap gap-1.5">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setCat(c);
                setIdx(0);
                setShowAnswer(false);
                setHintStep(0);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                cat === c ? 'bg-orange-500 text-black' : 'bg-[#1D202C] text-zinc-300 hover:bg-[#272B3B]'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setBlitzTimerOn((v) => !v);
              setSecs(20);
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer border ${
              blitzTimerOn
                ? 'bg-orange-500/20 border-orange-500/40 text-orange-300'
                : 'bg-[#1D202C] border-white/10 text-zinc-300'
            }`}
          >
            {blitzTimerOn ? `Temporizador: ${secs}s` : 'Activar temporizador (opcional)'}
          </button>
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              goNext(true);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1D202C] hover:bg-[#272B3B] text-xs font-semibold text-amber-200 cursor-pointer"
          >
            <Shuffle className="w-3.5 h-3.5" /> Aleatoria
          </button>
        </div>
      </div>

      <div className="bg-[#14161D] border border-white/10 rounded-2xl p-6 space-y-6">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-amber-400">
            {q.categoryEs} · {q.categoryHy} · Pregunta #{q.id} de {BLITZ_QUESTIONS.length}
          </span>
          <span className="font-mono text-zinc-400 tabular-nums">
            Respondidas hoy: {answeredCount}
          </span>
        </div>

        <div className="p-6 rounded-xl bg-[#1A1D28] border border-white/10 text-center space-y-2">
          <p className="text-2xl sm:text-3xl font-bold text-white leading-snug">
            <EsText text={q.qEs} hy={q.qHy} />
          </p>
          {showTranslation && <p className="text-base text-amber-300">{q.qHy}</p>}
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              soundEngine.playCorrect();
              setAnsweredCount((c) => c + 1);
              onAwardPoints('raz', 15, '¡Respuesta rápida de RAZ 7!', 'Ռազ 7-ի արագ պատասխանը');
              const enc = randomEncouragement();
              soundEngine.speakSpanish(enc.es);
              goNext(true);
            }}
            className="px-5 py-3 rounded-xl bg-orange-500 hover:bg-orange-400 text-black font-bold text-sm cursor-pointer"
          >
            ¡RAZ 7 respondió! (+15)
          </button>
          <button
            type="button"
            onClick={() => {
              soundEngine.playCorrect();
              setAnsweredCount((c) => c + 1);
              onAwardPoints('profesora', 15, '¡Respuesta rápida de Profesora!', 'Ուսուցչուհու արագ պատասխանը');
              goNext(true);
            }}
            className="px-5 py-3 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-200 font-bold text-sm cursor-pointer"
          >
            ¡Profesora respondió! (+15)
          </button>
          <button
            type="button"
            onClick={() => onFinishRound(answeredCount * 10, 0)}
            className="px-4 py-3 rounded-xl bg-[#1D202C] hover:bg-[#272B3B] border border-white/10 text-sm font-semibold text-zinc-200 cursor-pointer"
          >
            Hablamos juntos
          </button>
        </div>

        {showAnswer && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-[#1A1D28] border border-emerald-500/35 space-y-1">
              <div className="flex items-center justify-between">
                <p className="text-xs font-bold text-emerald-400">Ejemplo corto</p>
                <button
                  type="button"
                  onClick={() => soundEngine.speakSpanish(q.shortEs)}
                  className="text-emerald-300 cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
              <p className="text-base font-bold text-white">
                <EsText text={q.shortEs} hy={q.shortHy} />
              </p>
              <p className="text-xs text-zinc-300">{q.shortHy}</p>
            </div>

            <div className="p-4 rounded-xl bg-[#1A1D28] border border-amber-500/35 space-y-1">
              <div className="flex items-center justify-between">
                <p className="text-xs font-bold text-amber-400">Ejemplo completo</p>
                <button
                  type="button"
                  onClick={() => soundEngine.speakSpanish(q.fullEs)}
                  className="text-amber-300 cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
              <p className="text-base font-bold text-white">
                <EsText text={q.fullEs} hy={q.fullHy} />
              </p>
              <p className="text-xs text-zinc-300">{q.fullHy}</p>
            </div>
          </div>
        )}

        <ProgressiveSupportBox
          hintStep={hintStep}
          hintEs={`Puedes empezar diciendo: «${q.shortEs.split(' ').slice(0, 2).join(' ')}...»`}
          hintHy={`Կարող ես սկսել այսպես՝ «${q.shortHy}»`}
          choicesEs={[q.shortEs, q.fullEs]}
          answerEs={q.fullEs}
          answerHy={q.fullHy}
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
          onListen={() => soundEngine.speakSpanish(q.qEs)}
          onHowToPlay={onOpenRules}
          onNext={() => {
            soundEngine.playClick();
            goNext(false);
          }}
          onSwapRoles={onSwapRoles}
        />
      </div>
    </div>
  );
};
