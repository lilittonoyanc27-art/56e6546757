import React, { useState, useMemo, useEffect, useRef, useCallback } from 'react';
import {
  Lock,
  EyeOff,
  CheckCircle2,
  Sparkles,
  Volume2,
  Calculator,
  HelpCircle,
  Trophy,
  Timer,
  Zap,
  Play,
  RotateCcw,
  Flag,
  Crown,
} from 'lucide-react';
import { GameComponentProps } from './types';
import {
  GUESS_NUMBER_QUESTIONS,
  GUESS_NUMBER_ANSWERS,
  MATH_SIGNS,
  generateMathChallenge,
  MathOpType,
  MYSTERY_NUMBER_RIDDLES,
  SEQUENCES_DATA,
} from './dataNumbersMath';
import { numberToSpanish, numberToArmenian } from './dictionary';
import { randomEncouragement } from './dataSpecialGames';
import { soundEngine } from './sound';
import { EsText, GameControlBar, ProgressiveSupportBox } from './uiShared';

// ================= GAME 1: ADIVINA EL NÚMERO =================
export const GameAdivinaNumero: React.FC<GameComponentProps> = ({
  state,
  onAwardPoints,
  onSwapRoles,
  onFinishRound,
  onOpenRules,
}) => {
  const [maxRange, setMaxRange] = useState<20 | 50 | 100 | 1000>(50);
  const [secret, setSecret] = useState<number>(() => Math.floor(Math.random() * 50) + 1);
  const [customMode, setCustomMode] = useState(false);
  const [customInput, setCustomInput] = useState('');
  const [secretHidden, setSecretHidden] = useState(true);
  const [guessInput, setGuessInput] = useState('');
  const [guessHistory, setGuessHistory] = useState<{ val: number; feedbackEs: string; feedbackHy: string }[]>([]);
  const [solved, setSolved] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);
  const [showTranslation, setShowTranslation] = useState(false);
  const [hintStep, setHintStep] = useState(0);
  const [banner, setBanner] = useState<{ es: string; hy: string } | null>(null);

  const newRandomRound = (range = maxRange) => {
    const next = Math.floor(Math.random() * range) + 1;
    setSecret(next);
    setGuessHistory([]);
    setGuessInput('');
    setSolved(false);
    setShowAnswer(false);
    setHintStep(0);
    setBanner(null);
    setCustomMode(false);
    setSecretHidden(true);
  };

  const handleRangeChange = (r: 20 | 50 | 100 | 1000) => {
    soundEngine.playClick();
    setMaxRange(r);
    newRandomRound(r);
  };

  const handleSetCustomSecret = (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseInt(customInput, 10);
    if (isNaN(num) || num < 1 || num > maxRange) return;
    setSecret(num);
    setCustomInput('');
    setCustomMode(false);
    setSecretHidden(true);
    setGuessHistory([]);
    setSolved(false);
    setShowAnswer(false);
    setHintStep(0);
    soundEngine.playCorrect();
    setBanner({
      es: '¡Número secreto guardado y oculto! Ahora pasa el turno.',
      hy: 'Գաղտնի թիվը պահպանված և թաքցված է։ Հիմա փոխանցիր հերթը։',
    });
    onSwapRoles();
  };

  const handleGuess = (e: React.FormEvent) => {
    e.preventDefault();
    const g = parseInt(guessInput, 10);
    if (isNaN(g) || g < 1 || g > maxRange) return;
    setGuessInput('');

    if (g === secret) {
      soundEngine.playGoal();
      setSolved(true);
      setShowAnswer(true);
      const pts = Math.max(15, 40 - guessHistory.length * 4);
      const target = state.mode === 'equipo' ? 'equipo' : state.activeTurn;
      onAwardPoints(target, pts, '¡Adivinaste el número secreto!', 'Գուշակեցիր գաղտնի թիվը։');
      setGuessHistory((h) => [
        { val: g, feedbackEs: '¡Correcto! ¡Has acertado!', feedbackHy: 'Ճի՛շտ է։ Գուշակեցի՛ր։' },
        ...h,
      ]);
      setBanner(randomEncouragement());
      soundEngine.speakSpanish(`¡Correcto! Es el número ${numberToSpanish(secret)}`);
    } else {
      const diff = Math.abs(g - secret);
      const isHigher = secret > g;
      const closeTag = diff <= Math.max(2, Math.floor(maxRange * 0.05)) ? ' Estás muy cerca.' : diff <= Math.max(5, Math.floor(maxRange * 0.12)) ? ' Estás cerca.' : '';
      const closeHy = diff <= Math.max(2, Math.floor(maxRange * 0.05)) ? ' Շատ մոտ ես։' : diff <= Math.max(5, Math.floor(maxRange * 0.12)) ? ' Մոտ ես։' : '';
      const feedbackEs = isHigher
        ? `El número secreto es mayor que ${numberToSpanish(g)}.${closeTag}`
        : `El número secreto es menor que ${numberToSpanish(g)}.${closeTag}`;
      const feedbackHy = isHigher
        ? `Գաղտնի թիվը ${numberToArmenian(g)}-ից մեծ է։${closeHy}`
        : `Գաղտնի թիվը ${numberToArmenian(g)}-ից փոքր է։${closeHy}`;
      soundEngine.playHint();
      setGuessHistory((h) => [{ val: g, feedbackEs, feedbackHy }, ...h]);
      soundEngine.speakSpanish(isHigher ? 'Sí, es mayor.' : 'No, es menor.');
    }
  };

  const hintEs = useMemo(() => {
    const parity = secret % 2 === 0 ? 'Es un número par.' : 'Es un número impar.';
    const low = Math.max(1, secret - Math.max(3, Math.floor(maxRange * 0.1)));
    const high = Math.min(maxRange, secret + Math.max(3, Math.floor(maxRange * 0.1)));
    return `${parity} Está entre ${numberToSpanish(low)} (${low}) y ${numberToSpanish(high)} (${high}).`;
  }, [secret, maxRange]);

  const hintHy = useMemo(() => {
    const parity = secret % 2 === 0 ? 'Զույգ թիվ է։' : 'Կենտ թիվ է։';
    const low = Math.max(1, secret - Math.max(3, Math.floor(maxRange * 0.1)));
    const high = Math.min(maxRange, secret + Math.max(3, Math.floor(maxRange * 0.1)));
    return `${parity} Գտնվում է ${low}-ի և ${high}-ի միջև։`;
  }, [secret, maxRange]);

  const choicesEs = useMemo(() => {
    const other = secret + (secret > 3 ? -2 : 2);
    return [`${numberToSpanish(secret)} (${secret})`, `${numberToSpanish(other)} (${other})`];
  }, [secret]);

  return (
    <div className="space-y-5">
      {/* Range & Custom Secret Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-[#14161D] border border-white/10 rounded-xl p-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-zinc-400 mr-1">Rango:</span>
          {([20, 50, 100, 1000] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => handleRangeChange(r)}
              className={`px-3 py-1.5 rounded-lg text-sm font-bold tabular-nums transition-colors cursor-pointer ${
                maxRange === r
                  ? 'bg-orange-500 text-black'
                  : 'bg-[#1D202C] text-zinc-300 hover:bg-[#272B3B]'
              }`}
            >
              1 – {r}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            setCustomMode((v) => !v);
          }}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/35 text-sm font-semibold text-amber-200 cursor-pointer"
        >
          <Lock className="w-4 h-4" />
          <span>Pensar mi propio número secreto</span>
        </button>
      </div>

      {customMode && (
        <form
          onSubmit={handleSetCustomSecret}
          className="bg-[#181B25] border border-amber-500/40 rounded-xl p-4 flex flex-wrap items-center gap-3"
        >
          <div className="flex-1 min-w-[200px]">
            <p className="text-sm font-semibold text-white">
              <EsText
                text={`Escribe un número secreto del 1 al ${maxRange} sin que mire tu rival:`}
                hy={`Գրիր գաղտնի թիվ 1-ից ${maxRange}, առանց մրցակցի տեսնելու․`}
              />
            </p>
          </div>
          <input
            type="password"
            inputMode="numeric"
            value={customInput}
            onChange={(e) => setCustomInput(e.target.value)}
            placeholder={`1 - ${maxRange}`}
            className="w-32 px-3 py-2 rounded-lg bg-[#0E1016] border border-white/15 text-white font-mono text-center focus:outline-none focus:border-orange-500"
          />
          <button
            type="submit"
            className="px-4 py-2 rounded-lg bg-orange-500 hover:bg-orange-400 text-black font-bold text-sm cursor-pointer"
          >
            Ocultar y pasar turno
          </button>
        </form>
      )}

      {/* Main Arena Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 bg-[#14161D] border border-white/10 rounded-2xl p-6 space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-amber-400">
                <EsText text="Desafío del número secreto" hy="Գաղտնի թվի մարտահրավեր" wordLevel={false} />
              </p>
              <h2 className="text-2xl font-bold text-white mt-0.5">
                <EsText
                  text={`Adivina el número entre uno y ${numberToSpanish(maxRange)}`}
                  hy={`Գուշակիր թիվը մեկից ${numberToArmenian(maxRange)} միջակայքում`}
                />
              </h2>
            </div>
            <div className="w-16 h-16 rounded-xl bg-[#1D202C] border border-amber-500/35 flex items-center justify-center">
              {showAnswer || !secretHidden ? (
                <span className="font-mono text-2xl font-extrabold text-amber-400 tabular-nums">
                  {secret}
                </span>
              ) : (
                <EyeOff className="w-7 h-7 text-zinc-400" />
              )}
            </div>
          </div>

          {showTranslation && (
            <p className="text-sm text-amber-300 bg-amber-500/10 border border-amber-500/20 rounded-lg px-3.5 py-2">
              Գուշակիր թիվը 1-ից {maxRange} միջակայքում՝ տալով հարցեր իսպաներենով։
            </p>
          )}

          {/* Guess Form */}
          <form onSubmit={handleGuess} className="flex flex-wrap items-center gap-3">
            <input
              type="number"
              min={1}
              max={maxRange}
              value={guessInput}
              onChange={(e) => setGuessInput(e.target.value)}
              placeholder={`Escribe un número (1-${maxRange})`}
              className="flex-1 min-w-[180px] px-4 py-3 rounded-xl bg-[#0D0F14] border border-white/15 text-lg font-mono text-white focus:outline-none focus:border-orange-500"
            />
            <button
              type="submit"
              className="px-6 py-3 rounded-xl bg-orange-500 hover:bg-orange-400 text-black font-bold text-sm cursor-pointer whitespace-nowrap"
            >
              Probar número
            </button>
          </form>

          {guessInput && !isNaN(Number(guessInput)) && Number(guessInput) >= 0 && Number(guessInput) <= 1000 && (
            <div className="flex items-center justify-between px-3.5 py-2 rounded-lg bg-[#1A1D28] text-sm">
              <span className="text-zinc-300">
                En español: <strong className="text-amber-300">{numberToSpanish(Number(guessInput))}</strong>
              </span>
              <button
                type="button"
                onClick={() => soundEngine.speakSpanish(numberToSpanish(Number(guessInput)))}
                className="inline-flex items-center gap-1 text-xs text-orange-300 hover:text-orange-200 cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" /> Decir
              </button>
            </div>
          )}

          {banner && (
            <div className="p-4 rounded-xl bg-emerald-500/15 border border-emerald-500/35 flex items-center justify-between gap-3">
              <div>
                <p className="font-bold text-emerald-300">
                  <EsText text={banner.es} hy={banner.hy} />
                </p>
                <p className="text-xs text-zinc-300">{banner.hy}</p>
              </div>
              {solved && (
                <button
                  type="button"
                  onClick={() => onFinishRound(state.activeTurn === 'raz' ? 30 : 0, state.activeTurn === 'profesora' ? 30 : 0)}
                  className="px-3.5 py-2 rounded-lg bg-amber-400 text-black font-bold text-xs cursor-pointer whitespace-nowrap"
                >
                  Hablar ahora
                </button>
              )}
            </div>
          )}

          {showAnswer && (
            <div className="p-4 rounded-xl bg-[#1A1D28] border border-emerald-500/35 flex items-center justify-between">
              <div>
                <p className="text-xs text-emerald-400 font-semibold">Número secreto:</p>
                <p className="text-xl font-bold text-white">
                  {secret} — <EsText text={numberToSpanish(secret)} hy={numberToArmenian(secret)} />
                </p>
                <p className="text-xs text-zinc-300">{numberToArmenian(secret)}</p>
              </div>
              <button
                type="button"
                onClick={() => soundEngine.speakSpanish(numberToSpanish(secret))}
                className="p-2.5 rounded-lg bg-emerald-500/20 text-emerald-300 cursor-pointer"
              >
                <Volume2 className="w-5 h-5" />
              </button>
            </div>
          )}

          <ProgressiveSupportBox
            hintStep={hintStep}
            hintEs={hintEs}
            hintHy={hintHy}
            choicesEs={choicesEs}
            answerEs={`${numberToSpanish(secret)} (${secret})`}
            answerHy={numberToArmenian(secret)}
            showTranslation={showTranslation}
          />

          {/* Guess Log */}
          {guessHistory.length > 0 && (
            <div className="space-y-2 max-h-48 overflow-y-auto pt-2">
              <p className="text-xs font-semibold text-zinc-400">Historial de intentos ({guessHistory.length}):</p>
              {guessHistory.map((item, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between gap-3 px-3.5 py-2 rounded-lg bg-[#1A1D28] border border-white/5 text-sm"
                >
                  <span className="font-mono font-bold text-orange-400 tabular-nums">{item.val}</span>
                  <span className="flex-1 text-zinc-200">
                    <EsText text={item.feedbackEs} hy={item.feedbackHy} />
                  </span>
                </div>
              ))}
            </div>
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
            onListen={() => soundEngine.speakSpanish(`Adivina el número entre uno y ${numberToSpanish(maxRange)}`)}
            onHowToPlay={onOpenRules}
            onNext={() => {
              soundEngine.playClick();
              newRandomRound();
            }}
            onSwapRoles={onSwapRoles}
          />
        </div>

        {/* Right Side: Useful Spanish Questions & Answers */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-[#14161D] border border-white/10 rounded-2xl p-5 space-y-3">
            <h3 className="text-base font-bold text-amber-300">
              <EsText text="Preguntas útiles en español" hy="Օգտակար հարցեր իսպաներենով" wordLevel={false} />
            </h3>
            <div className="space-y-2">
              {GUESS_NUMBER_QUESTIONS.map((q) => (
                <div
                  key={q.es}
                  className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-[#1B1E2A] border border-white/5 text-sm"
                >
                  <div>
                    <EsText text={q.es} hy={q.hy} className="text-zinc-100 font-medium" />
                    {showTranslation && <p className="text-xs text-zinc-400">{q.hy}</p>}
                  </div>
                  <button
                    type="button"
                    onClick={() => soundEngine.speakSpanish(q.es)}
                    className="p-1.5 rounded bg-white/5 hover:bg-orange-500/20 text-amber-300 cursor-pointer shrink-0"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#14161D] border border-white/10 rounded-2xl p-5 space-y-3">
            <h3 className="text-base font-bold text-orange-300">
              <EsText text="Respuestas útiles" hy="Օգտակար պատասխաններ" wordLevel={false} />
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {GUESS_NUMBER_ANSWERS.map((a) => (
                <button
                  key={a.es}
                  type="button"
                  onClick={() => soundEngine.speakSpanish(a.es)}
                  className="text-left px-3 py-2 rounded-lg bg-[#1B1E2A] hover:bg-orange-500/15 border border-white/5 text-sm text-zinc-100 cursor-pointer transition-colors"
                >
                  <EsText text={a.es} hy={a.hy} />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ================= GAME 2: BATALLA MATEMÁTICA =================
export const GameBatallaMatematica: React.FC<GameComponentProps> = ({
  state,
  onAwardPoints,
  onSwapRoles,
  onFinishRound,
  onOpenRules,
}) => {
  const [opFilter, setOpFilter] = useState<MathOpType | 'mixto'>('mixto');
  const [challenge, setChallenge] = useState(() =>
    generateMathChallenge('mixto', state.settings.difficulty)
  );
  const [userInput, setUserInput] = useState('');
  const [showAnswer, setShowAnswer] = useState(false);
  const [showTranslation, setShowTranslation] = useState(false);
  const [hintStep, setHintStep] = useState(0);
  const [feedback, setFeedback] = useState<{ ok: boolean; es: string; hy: string } | null>(null);
  const [solvedCount, setSolvedCount] = useState(0);

  const nextChallenge = (op = opFilter) => {
    setChallenge(generateMathChallenge(op, state.settings.difficulty));
    setUserInput('');
    setShowAnswer(false);
    setHintStep(0);
    setFeedback(null);
  };

  const handleCheck = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = userInput.trim().toLowerCase();
    if (!cleaned) return;
    const isRight =
      cleaned === challenge.answerNum.toLowerCase() ||
      challenge.answerEs.toLowerCase().includes(cleaned);

    if (isRight) {
      soundEngine.playCorrect();
      setShowAnswer(true);
      const enc = randomEncouragement();
      setFeedback({ ok: true, es: `${enc.es} Respuesta: ${challenge.answerEs}`, hy: `${enc.hy} Պատասխան՝ ${challenge.answerHy}` });
      const target = state.mode === 'equipo' ? 'equipo' : state.activeTurn;
      onAwardPoints(target, 20, '¡Reto matemático resuelto!', 'Մաթեմատիկական խնդիրը լուծված է։');
      setSolvedCount((c) => c + 1);
      soundEngine.speakSpanish(challenge.answerEs);
    } else {
      soundEngine.playGentleTryAgain();
      setHintStep((s) => Math.min(3, Math.max(1, s + 1)));
      setFeedback({
        ok: false,
        es: '¡Casi lo tienes! Mira la pista y vuelve a intentarlo.',
        hy: 'Գրեթե գտար։ Նայիր հուշմանը և նորից փորձիր։',
      });
    }
  };

  const opTabs: { id: MathOpType | 'mixto'; labelEs: string }[] = [
    { id: 'mixto', labelEs: 'Mezclado' },
    { id: 'suma', labelEs: 'Suma (+)' },
    { id: 'resta', labelEs: 'Resta (−)' },
    { id: 'multiplicacion', labelEs: 'Por (×)' },
    { id: 'division', labelEs: 'División (÷)' },
    { id: 'comparacion', labelEs: 'Comparar' },
    { id: 'logica', labelEs: 'Lógica' },
  ];

  return (
    <div className="space-y-5">
      {/* Operation Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-[#14161D] border border-white/10 rounded-xl p-3">
        <div className="flex flex-wrap gap-1.5">
          {opTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setOpFilter(tab.id);
                nextChallenge(tab.id);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                opFilter === tab.id
                  ? 'bg-orange-500 text-black'
                  : 'bg-[#1D202C] text-zinc-300 hover:bg-[#262B3A]'
              }`}
            >
              {tab.labelEs}
            </button>
          ))}
        </div>
        <span className="text-xs text-zinc-400 font-mono tabular-nums px-2">
          Resueltos: {solvedCount}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Main Math Card */}
        <div className="lg:col-span-8 bg-[#14161D] border border-white/10 rounded-2xl p-6 space-y-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-amber-400">
              <Calculator className="w-3.5 h-3.5 inline mr-1" />
              Di la operación y la respuesta en español
            </span>
            <span className="font-mono text-2xl sm:text-3xl font-extrabold text-orange-400 tabular-nums">
              {challenge.expression}
            </span>
          </div>

          <div className="p-5 rounded-xl bg-[#1A1D28] border border-white/10 space-y-2">
            <p className="text-xl sm:text-2xl font-bold text-white leading-snug">
              <EsText text={challenge.questionEs} hy={challenge.questionHy} />
            </p>
            {showTranslation && (
              <p className="text-sm text-amber-300 pt-1">{challenge.questionHy}</p>
            )}
          </div>

          <form onSubmit={handleCheck} className="flex flex-wrap gap-3">
            <input
              type="text"
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              placeholder="Escribe el número o la palabra en español..."
              className="flex-1 min-w-[200px] px-4 py-3 rounded-xl bg-[#0D0F14] border border-white/15 text-base text-white focus:outline-none focus:border-orange-500"
            />
            <button
              type="submit"
              className="px-6 py-3 rounded-xl bg-orange-500 hover:bg-orange-400 text-black font-bold text-sm cursor-pointer"
            >
              Comprobar
            </button>
          </form>

          {feedback && (
            <div
              className={`p-4 rounded-xl border ${
                feedback.ok
                  ? 'bg-emerald-500/15 border-emerald-500/35 text-emerald-200'
                  : 'bg-amber-500/15 border-amber-500/35 text-amber-200'
              }`}
            >
              <p className="font-bold text-sm">
                <EsText text={feedback.es} hy={feedback.hy} />
              </p>
              <p className="text-xs opacity-90 mt-0.5">{feedback.hy}</p>
            </div>
          )}

          {showAnswer && (
            <div className="p-4 rounded-xl bg-[#1B1F2B] border border-emerald-500/35 flex items-center justify-between">
              <div>
                <p className="text-xs text-emerald-400 font-semibold">Respuesta en español:</p>
                <p className="text-xl font-bold text-white">
                  <EsText text={challenge.answerEs} hy={challenge.answerHy} />
                </p>
                <p className="text-xs text-zinc-300">{challenge.answerHy}</p>
              </div>
              <button
                type="button"
                onClick={() => soundEngine.speakSpanish(challenge.answerEs)}
                className="p-2.5 rounded-lg bg-emerald-500/20 text-emerald-300 cursor-pointer"
              >
                <Volume2 className="w-5 h-5" />
              </button>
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

          <div className="flex justify-end">
            {solvedCount >= 3 && (
              <button
                type="button"
                onClick={() => onFinishRound(solvedCount * 10, 0)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-amber-400 hover:bg-amber-300 text-black font-bold text-xs cursor-pointer"
              >
                <Trophy className="w-4 h-4" />
                Terminar ronda y pasar a Hablamos Juntos
              </button>
            )}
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
            onListen={() => soundEngine.speakSpanish(challenge.questionEs)}
            onHowToPlay={onOpenRules}
            onNext={() => {
              soundEngine.playClick();
              nextChallenge();
            }}
            onSwapRoles={onSwapRoles}
          />
        </div>

        {/* Math Signs Guide */}
        <div className="lg:col-span-4 bg-[#14161D] border border-white/10 rounded-2xl p-5 space-y-3">
          <h3 className="text-base font-bold text-amber-300">
            <EsText text="Signos matemáticos" hy="Մաթեմատիկական նշաններ" wordLevel={false} />
          </h3>
          <div className="space-y-2">
            {MATH_SIGNS.map((sign) => (
              <div
                key={sign.es}
                onClick={() => soundEngine.speakSpanish(`${sign.es}. ${sign.exampleEs}`)}
                className="flex items-center justify-between gap-3 p-3 rounded-xl bg-[#1A1D28] hover:bg-[#222636] border border-white/5 cursor-pointer transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg bg-orange-500/20 text-orange-400 font-mono font-bold text-lg flex items-center justify-center shrink-0">
                    {sign.symbol}
                  </span>
                  <div>
                    <div className="text-sm font-bold text-white">
                      <EsText text={sign.es} hy={sign.hy} wordLevel={false} />
                    </div>
                    <div className="text-xs text-amber-300/90">{sign.hy}</div>
                  </div>
                </div>
                <Volume2 className="w-4 h-4 text-zinc-400 shrink-0" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// ================= GAME 3: EL NÚMERO MISTERIOSO (55 RIDDLES) =================
export const GameNumeroMisterioso: React.FC<GameComponentProps> = ({
  state,
  onAwardPoints,
  onSwapRoles,
  onFinishRound,
  onOpenRules,
}) => {
  const [levelFilter, setLevelFilter] = useState<0 | 1 | 2 | 3>(0);
  const pool = useMemo(
    () => (levelFilter === 0 ? MYSTERY_NUMBER_RIDDLES : MYSTERY_NUMBER_RIDDLES.filter((r) => r.level === levelFilter)),
    [levelFilter]
  );
  const [index, setIndex] = useState(0);
  const [visibleClues, setVisibleClues] = useState(2);
  const [guess, setGuess] = useState('');
  const [showAnswer, setShowAnswer] = useState(false);
  const [showTranslation, setShowTranslation] = useState(false);
  const [hintStep, setHintStep] = useState(0);
  const [statusMsg, setStatusMsg] = useState<{ ok: boolean; es: string; hy: string } | null>(null);

  const riddle = pool[index % pool.length];

  const goNext = () => {
    setIndex((i) => (i + 1) % pool.length);
    setVisibleClues(2);
    setGuess('');
    setShowAnswer(false);
    setHintStep(0);
    setStatusMsg(null);
  };

  const checkGuess = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = guess.trim().toLowerCase();
    const spWord = numberToSpanish(riddle.answer).toLowerCase();
    if (!cleaned) return;
    if (cleaned === String(riddle.answer) || cleaned === spWord) {
      soundEngine.playCorrect();
      setShowAnswer(true);
      setVisibleClues(4);
      const pts = visibleClues <= 2 ? 30 : visibleClues === 3 ? 20 : 15;
      onAwardPoints(state.mode === 'equipo' ? 'equipo' : state.activeTurn, pts, '¡Número misterioso descubierto!', 'Խորհրդավոր թիվը բացահայտված է։');
      const enc = randomEncouragement();
      setStatusMsg({ ok: true, es: `${enc.es} ¡Es ${spWord} (${riddle.answer})!`, hy: `${enc.hy} Պատասխանը ${riddle.answer} է։` });
      soundEngine.speakSpanish(`¡Excelente! Es el número ${spWord}`);
    } else {
      soundEngine.playGentleTryAgain();
      if (visibleClues < 4) setVisibleClues((v) => v + 1);
      setStatusMsg({ ok: false, es: '¡Buen intento! Hemos abierto una pista más.', hy: 'Լավ փորձ էր։ Եվս մեկ հուշում բացեցինք։' });
    }
  };

  const choices = [
    `${numberToSpanish(riddle.answer)} (${riddle.answer})`,
    `${numberToSpanish(riddle.answer + 2)} (${riddle.answer + 2})`,
  ];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 bg-[#14161D] border border-white/10 rounded-xl p-3">
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 0, label: `Todos (${MYSTERY_NUMBER_RIDDLES.length})` },
            { id: 1, label: 'Nivel 1 (1–30)' },
            { id: 2, label: 'Nivel 2 (31–99)' },
            { id: 3, label: 'Nivel 3 (100–1000)' },
          ].map((lvl) => (
            <button
              key={lvl.id}
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setLevelFilter(lvl.id as 0 | 1 | 2 | 3);
                setIndex(0);
                setVisibleClues(2);
                setShowAnswer(false);
                setHintStep(0);
                setStatusMsg(null);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold cursor-pointer ${
                levelFilter === lvl.id
                  ? 'bg-orange-500 text-black'
                  : 'bg-[#1D202C] text-zinc-300 hover:bg-[#262B3A]'
              }`}
            >
              {lvl.label}
            </button>
          ))}
        </div>
        <span className="text-xs font-mono text-amber-300 tabular-nums">
          Enigma #{(index % pool.length) + 1} / {pool.length}
        </span>
      </div>

      <div className="bg-[#14161D] border border-white/10 rounded-2xl p-6 space-y-5">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-white">
            <EsText text="¿Qué número soy?" hy="Ո՞ր թիվն եմ ես։" />
          </h2>
          {visibleClues < 4 && (
            <button
              type="button"
              onClick={() => {
                soundEngine.playHint();
                setVisibleClues((v) => Math.min(4, v + 1));
              }}
              className="px-3.5 py-2 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/35 text-xs font-semibold text-amber-200 cursor-pointer"
            >
              Mostrar otra pista ({visibleClues}/4)
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {riddle.cluesEs.slice(0, visibleClues).map((clue, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl bg-[#1A1D28] border border-white/10 space-y-1.5"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-orange-400">Pista {idx + 1}</span>
                <button
                  type="button"
                  onClick={() => soundEngine.speakSpanish(clue)}
                  className="text-zinc-400 hover:text-amber-300 cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
              <p className="text-base font-medium text-white">
                <EsText text={clue} hy={riddle.cluesHy[idx]} />
              </p>
              {showTranslation && <p className="text-xs text-amber-300">{riddle.cluesHy[idx]}</p>}
            </div>
          ))}
        </div>

        <form onSubmit={checkGuess} className="flex flex-wrap gap-3">
          <input
            type="text"
            value={guess}
            onChange={(e) => setGuess(e.target.value)}
            placeholder="Escribe el número (ej. 24 o veinticuatro)..."
            className="flex-1 min-w-[200px] px-4 py-3 rounded-xl bg-[#0D0F14] border border-white/15 text-base text-white focus:outline-none focus:border-orange-500"
          />
          <button
            type="submit"
            className="px-6 py-3 rounded-xl bg-orange-500 hover:bg-orange-400 text-black font-bold text-sm cursor-pointer"
          >
            Responder
          </button>
          <button
            type="button"
            onClick={() => onFinishRound(20, 0)}
            className="px-4 py-3 rounded-xl bg-[#1D202C] hover:bg-[#272B3B] text-amber-200 font-semibold text-sm border border-white/10 cursor-pointer"
          >
            Hablamos juntos
          </button>
        </form>

        {statusMsg && (
          <div
            className={`p-4 rounded-xl border ${
              statusMsg.ok
                ? 'bg-emerald-500/15 border-emerald-500/35 text-emerald-200'
                : 'bg-amber-500/15 border-amber-500/35 text-amber-200'
            }`}
          >
            <p className="font-bold text-sm">
              <EsText text={statusMsg.es} hy={statusMsg.hy} />
            </p>
          </div>
        )}

        {showAnswer && (
          <div className="p-4 rounded-xl bg-[#1A1D28] border border-emerald-500/40 flex items-center justify-between">
            <div>
              <p className="text-xs text-emerald-400 font-semibold">Respuesta:</p>
              <p className="text-2xl font-extrabold text-white">
                {numberToSpanish(riddle.answer)} — {riddle.answer}
              </p>
              <p className="text-sm text-amber-200">{numberToArmenian(riddle.answer)}</p>
            </div>
            <button
              type="button"
              onClick={() => soundEngine.speakSpanish(numberToSpanish(riddle.answer))}
              className="p-3 rounded-lg bg-emerald-500/20 text-emerald-300 cursor-pointer"
            >
              <Volume2 className="w-5 h-5" />
            </button>
          </div>
        )}

        <ProgressiveSupportBox
          hintStep={hintStep}
          hintEs={riddle.cluesEs[3]}
          hintHy={riddle.cluesHy[3]}
          choicesEs={choices}
          answerEs={`${numberToSpanish(riddle.answer)} (${riddle.answer})`}
          answerHy={numberToArmenian(riddle.answer)}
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
            setVisibleClues(4);
            setHintStep((s) => Math.min(3, s + 1));
          }}
          hintStep={hintStep}
          onTranslate={() => {
            soundEngine.playClick();
            setShowTranslation((v) => !v);
          }}
          translationVisible={showTranslation}
          onListen={() => soundEngine.speakSpanish(riddle.cluesEs.slice(0, visibleClues).join(' '))}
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

// ================= GAME 4: CONTINÚA LA SECUENCIA =================
export const GameContinuaSecuencia: React.FC<GameComponentProps> = ({
  state,
  onAwardPoints,
  onSwapRoles,
  onFinishRound,
  onOpenRules,
}) => {
  const [catFilter, setCatFilter] = useState<string>('todas');
  const pool = useMemo(
    () => (catFilter === 'todas' ? SEQUENCES_DATA : SEQUENCES_DATA.filter((s) => s.category === catFilter)),
    [catFilter]
  );
  const [idx, setIdx] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [showTranslation, setShowTranslation] = useState(false);
  const [hintStep, setHintStep] = useState(0);
  const [explainedBonus, setExplainedBonus] = useState(false);

  const item = pool[idx % pool.length];

  const handleNext = () => {
    setIdx((i) => (i + 1) % pool.length);
    setShowAnswer(false);
    setHintStep(0);
    setExplainedBonus(false);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-1.5 bg-[#14161D] border border-white/10 rounded-xl p-3">
        {[
          { id: 'todas', label: 'Todas' },
          { id: 'numeros', label: 'Números' },
          { id: 'colores', label: 'Colores' },
          { id: 'dias', label: 'Días' },
          { id: 'meses', label: 'Meses' },
          { id: 'letras', label: 'Letras' },
          { id: 'objetos', label: 'Objetos' },
        ].map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setCatFilter(c.id);
              setIdx(0);
              setShowAnswer(false);
              setHintStep(0);
              setExplainedBonus(false);
            }}
            className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold cursor-pointer ${
              catFilter === c.id ? 'bg-orange-500 text-black' : 'bg-[#1D202C] text-zinc-300 hover:bg-[#272B3B]'
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="bg-[#14161D] border border-white/10 rounded-2xl p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-amber-400">
              {item.categoryEs} · {item.categoryHy}
            </p>
            <h2 className="text-2xl font-bold text-white mt-0.5">
              <EsText text="¿Qué continúa en esta secuencia?" hy="Ի՞նչն է շարունակում այս հաջորդականությունը։" />
            </h2>
          </div>
          <span className="font-mono text-xs text-zinc-400">
            #{(idx % pool.length) + 1} / {pool.length}
          </span>
        </div>

        {/* Sequence Tiles */}
        <div className="flex flex-wrap items-center gap-3">
          {item.itemsEs.map((el, i) => (
            <div
              key={i}
              onClick={() => soundEngine.speakSpanish(el)}
              className="px-4 py-3 rounded-xl bg-[#1B1F2C] border border-white/10 text-lg font-bold text-white cursor-pointer hover:border-orange-500/50 transition-colors"
            >
              <EsText text={el} hy={item.itemsHy[i]} />
              {showTranslation && (
                <div className="text-xs text-amber-300 font-normal mt-0.5">{item.itemsHy[i]}</div>
              )}
            </div>
          ))}
          <div className="px-5 py-3 rounded-xl bg-orange-500/15 border-2 border-dashed border-orange-500/60 text-lg font-extrabold text-orange-300">
            {showAnswer ? (
              <EsText text={item.answerEs} hy={item.answerHy} />
            ) : (
              '¿ ... ?'
            )}
          </div>
        </div>

        {/* Interactive Action Buttons for Speaking & Pattern Explanation */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => {
              soundEngine.playCorrect();
              setShowAnswer(true);
              onAwardPoints(state.mode === 'equipo' ? 'equipo' : state.activeTurn, 15, '¡Secuencia completada!', 'Հաջորդականությունը լրացված է։');
              soundEngine.speakSpanish(item.answerEs);
            }}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-sm font-bold text-emerald-200 cursor-pointer"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>¡Acerté en voz alta! (+15)</span>
          </button>

          <button
            type="button"
            disabled={explainedBonus}
            onClick={() => {
              soundEngine.playFanfare();
              setExplainedBonus(true);
              onAwardPoints(state.mode === 'equipo' ? 'equipo' : state.activeTurn, 15, '¡Explicaste la regla en español!', 'Կանոնը բացատրեցիր իսպաներենով։');
            }}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-bold cursor-pointer ${
              explainedBonus
                ? 'bg-amber-500/10 border-amber-500/20 text-amber-400/60 cursor-default'
                : 'bg-amber-500/20 hover:bg-amber-500/30 border-amber-500/40 text-amber-200'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>{explainedBonus ? 'Regla explicada (+15)' : 'Expliqué la regla (+15 extra)'}</span>
          </button>

          <button
            type="button"
            onClick={() => onFinishRound(15, 0)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1D202C] hover:bg-[#262B3A] text-zinc-200 text-sm font-semibold border border-white/10 cursor-pointer"
          >
            <HelpCircle className="w-4 h-4 text-amber-400" />
            <span>Hablamos juntos</span>
          </button>
        </div>

        {showAnswer && (
          <div className="p-4 rounded-xl bg-[#1A1D28] border border-emerald-500/35 space-y-2">
            <p className="text-lg font-bold text-white">
              Respuesta: <EsText text={item.answerEs} hy={item.answerHy} /> ({item.answerHy})
            </p>
            <p className="text-sm text-zinc-200">
              Regla: <EsText text={item.ruleEs} hy={item.ruleHy} />
            </p>
            <p className="text-xs text-amber-300">{item.ruleHy}</p>
          </div>
        )}

        <ProgressiveSupportBox
          hintStep={hintStep}
          hintEs={item.hintEs}
          hintHy={item.hintHy}
          choicesEs={item.choicesEs}
          answerEs={item.answerEs}
          answerHy={item.answerHy}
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
          onListen={() => soundEngine.speakSpanish(item.itemsEs.join(', '))}
          onHowToPlay={onOpenRules}
          onNext={() => {
            soundEngine.playClick();
            handleNext();
          }}
          onSwapRoles={onSwapRoles}
        />
      </div>
    </div>
  );
};

// ================= GAME 21: CONTRARRELOJ DE NÚMEROS (SPEED COMPETITION) =================

interface SpeedRunRecord {
  timeMs: number;
  count: number;
  numbers: number[];
}

function generateSpeedDeck(maxRange: number, length: number): number[] {
  const result: number[] = [];
  let prev = -1;
  for (let i = 0; i < length; i++) {
    let next = Math.floor(Math.random() * maxRange) + 1;
    if (next === prev && maxRange > 2) {
      next = ((next + 3) % maxRange) + 1;
    }
    prev = next;
    result.push(next);
  }
  return result;
}

function formatSeconds(ms: number): string {
  return `${(ms / 1000).toFixed(2)} s`;
}

export const GameContrarrelojNumeros: React.FC<GameComponentProps> = ({
  state,
  onAwardPoints,
  onSwapRoles,
  onFinishRound,
  onOpenRules,
}) => {
  const [speedMode, setSpeedMode] = useState<'race' | 'sprint'>('race');
  const [maxRange, setMaxRange] = useState<20 | 50 | 100 | 1000>(50);
  const [raceTarget, setRaceTarget] = useState<10 | 15 | 20>(10);
  const [sprintSeconds, setSprintSeconds] = useState<15 | 30 | 60>(30);

  const [phase, setPhase] = useState<'idle' | 'running' | 'finished'>('idle');
  const [deck, setDeck] = useState<number[]>(() => generateSpeedDeck(50, 20));
  const [currentIdx, setCurrentIdx] = useState(0);
  const [spokenNumbers, setSpokenNumbers] = useState<number[]>([]);
  const spokenNumbersRef = useRef<number[]>([]);

  useEffect(() => {
    spokenNumbersRef.current = spokenNumbers;
  }, [spokenNumbers]);

  const [elapsedMs, setElapsedMs] = useState(0);
  const [remainingMs, setRemainingMs] = useState(30000);
  const startTimeRef = useRef<number>(0);

  const [razRecord, setRazRecord] = useState<SpeedRunRecord | null>(null);
  const [profRecord, setProfRecord] = useState<SpeedRunRecord | null>(null);
  const [duelAwarded, setDuelAwarded] = useState(false);

  const [showAnswer, setShowAnswer] = useState(false);
  const [showTranslation, setShowTranslation] = useState(false);
  const [hintStep, setHintStep] = useState(0);

  const activePlayer = state.activeTurn;
  const activePlayerName =
    activePlayer === 'raz'
      ? 'RAZ 7'
      : state.mode === 'vs-ordenador'
      ? 'ORDENADOR'
      : 'PROFESORA';

  const currentNumber = deck[currentIdx % deck.length] ?? 7;
  const currentEs = numberToSpanish(currentNumber);
  const currentHy = numberToArmenian(currentNumber);

  const decoyNumber = useMemo(() => {
    if (currentNumber <= 10) return currentNumber === 10 ? 9 : currentNumber + 1;
    const alt = currentNumber + (currentNumber % 2 === 0 ? 10 : -10);
    return Math.max(1, Math.min(maxRange, alt === currentNumber ? currentNumber + 1 : alt));
  }, [currentNumber, maxRange]);

  const choicesEs = useMemo(() => {
    const decoyEs = numberToSpanish(decoyNumber);
    return currentNumber % 2 === 0 ? [currentEs, decoyEs] : [decoyEs, currentEs];
  }, [currentNumber, currentEs, decoyNumber]);

  const hintTextEs = useMemo(() => {
    if (currentNumber <= 15) {
      return `Es un número del 1 al 15. Empieza por «${currentEs.slice(0, 2)}...».`;
    }
    if (currentNumber < 100) {
      const tens = Math.floor(currentNumber / 10) * 10;
      return `Tiene ${Math.floor(currentNumber / 10)} decenas (${numberToSpanish(tens)}) y empieza por «${currentEs.slice(0, 3)}...».`;
    }
    const hundreds = Math.floor(currentNumber / 100) * 100;
    return `Empieza por ${numberToSpanish(hundreds)} («${currentEs.slice(0, 4)}...»).`;
  }, [currentNumber, currentEs]);

  const hintTextHy = useMemo(() => {
    if (currentNumber <= 15) {
      return `Թիվը 1-ից 15-ի միջակայքում է և սկսվում է «${currentEs.slice(0, 2)}...»-ով։`;
    }
    if (currentNumber < 100) {
      const tens = Math.floor(currentNumber / 10) * 10;
      return `Տասնավորը ${tens} է (${numberToSpanish(tens)}), սկսվում է «${currentEs.slice(0, 3)}...»-ով։`;
    }
    const hundreds = Math.floor(currentNumber / 100) * 100;
    return `Հարյուրավորը ${hundreds} է (${numberToSpanish(hundreds)})։`;
  }, [currentNumber, currentEs]);

  const finishCurrentRun = useCallback(
    (finalTimeMs: number, finalSpoken: number[]) => {
      setPhase('finished');
      soundEngine.playFanfare();
      const record: SpeedRunRecord = {
        timeMs: finalTimeMs,
        count: finalSpoken.length,
        numbers: finalSpoken,
      };
      if (activePlayer === 'raz') {
        setRazRecord(record);
      } else {
        setProfRecord(record);
      }
    },
    [activePlayer]
  );

  // High-precision timer loop
  useEffect(() => {
    if (phase !== 'running') return;
    let lastBeepSec = -1;
    const interval = window.setInterval(() => {
      const now = performance.now();
      const diff = now - startTimeRef.current;
      if (speedMode === 'race') {
        setElapsedMs(diff);
      } else {
        const totalMs = sprintSeconds * 1000;
        const left = Math.max(0, totalMs - diff);
        setRemainingMs(left);
        const secsLeft = Math.ceil(left / 1000);
        if (secsLeft <= 5 && secsLeft > 0 && secsLeft !== lastBeepSec) {
          lastBeepSec = secsLeft;
          soundEngine.playTick();
        }
        if (left <= 0) {
          clearInterval(interval);
          finishCurrentRun(totalMs, spokenNumbersRef.current);
        }
      }
    }, 50);

    return () => clearInterval(interval);
  }, [phase, speedMode, sprintSeconds, finishCurrentRun]);

  const startRun = () => {
    const newDeck = generateSpeedDeck(maxRange, speedMode === 'race' ? raceTarget : 120);
    setDeck(newDeck);
    setCurrentIdx(0);
    setSpokenNumbers([]);
    setElapsedMs(0);
    setRemainingMs(sprintSeconds * 1000);
    setShowAnswer(false);
    setHintStep(0);
    startTimeRef.current = performance.now();
    setPhase('running');
    soundEngine.playEngineRev();
  };

  const handleSaidNumber = useCallback(() => {
    if (phase !== 'running') return;
    const num = deck[currentIdx % deck.length];
    const nextSpoken = [...spokenNumbers, num];
    setSpokenNumbers(nextSpoken);
    setShowAnswer(false);
    setHintStep(0);

    if (speedMode === 'race' && nextSpoken.length >= raceTarget) {
      const finalMs = performance.now() - startTimeRef.current;
      setElapsedMs(finalMs);
      finishCurrentRun(finalMs, nextSpoken);
      return;
    }

    soundEngine.playCorrect();
    setCurrentIdx((idx) => idx + 1);
  }, [phase, deck, currentIdx, spokenNumbers, speedMode, raceTarget, finishCurrentRun]);

  // Keyboard Space / Enter support for fast tapping during live race
  useEffect(() => {
    if (phase !== 'running') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.code === 'Enter') {
        const tag = (e.target as HTMLElement | null)?.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'BUTTON') return;
        e.preventDefault();
        handleSaidNumber();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [phase, handleSaidNumber]);

  const resetDuel = () => {
    soundEngine.playClick();
    setPhase('idle');
    setRazRecord(null);
    setProfRecord(null);
    setDuelAwarded(false);
    setSpokenNumbers([]);
    setElapsedMs(0);
    setRemainingMs(sprintSeconds * 1000);
    setCurrentIdx(0);
    setShowAnswer(false);
    setHintStep(0);
  };

  const prepareOtherPlayerTurn = () => {
    onSwapRoles();
    setPhase('idle');
    setSpokenNumbers([]);
    setElapsedMs(0);
    setRemainingMs(sprintSeconds * 1000);
    setCurrentIdx(0);
    setShowAnswer(false);
    setHintStep(0);
  };

  // Determine duel winner when both records exist
  const duelSummary = useMemo(() => {
    if (!razRecord || !profRecord) return null;
    if (speedMode === 'race') {
      const diffMs = Math.abs(razRecord.timeMs - profRecord.timeMs);
      if (diffMs < 50) {
        return {
          winner: 'empate' as const,
          titleEs: '¡Empate de fotofinish!',
          titleHy: 'Հավասար արդյունք մինչև վայրկյանի մասը։',
          detailEs: `Ambos terminaron en ${formatSeconds(razRecord.timeMs)}.`,
        };
      }
      const razWon = razRecord.timeMs < profRecord.timeMs;
      return {
        winner: razWon ? ('raz' as const) : ('profesora' as const),
        titleEs: razWon ? '¡RAZ 7 es el más rápido!' : '¡Profesora fue más rápida!',
        titleHy: razWon ? 'ՌԱԶ 7-ը ամենաարագն է։' : 'Ուսուցչուհին ավելի արագ էր։',
        detailEs: `Ventaja de ${formatSeconds(diffMs)} en ${raceTarget} números.`,
      };
    } else {
      const diffCount = Math.abs(razRecord.count - profRecord.count);
      if (diffCount === 0) {
        return {
          winner: 'empate' as const,
          titleEs: `¡Empate exacto con ${razRecord.count} números!`,
          titleHy: `Հավասար արդյունք՝ ${razRecord.count} թիվ։`,
          detailEs: `Excelente velocidad de ambos en ${sprintSeconds} segundos.`,
        };
      }
      const razWon = razRecord.count > profRecord.count;
      return {
        winner: razWon ? ('raz' as const) : ('profesora' as const),
        titleEs: razWon ? '¡RAZ 7 gana el sprint!' : '¡Profesora gana el sprint!',
        titleHy: razWon ? 'ՌԱԶ 7-ը հաղթեց սպրինտում։' : 'Ուսուցչուհին հաղթեց սպրինտում։',
        detailEs: `Diferencia de +${diffCount} números en ${sprintSeconds} segundos.`,
      };
    }
  }, [razRecord, profRecord, speedMode, raceTarget, sprintSeconds]);

  const handleCrownDuel = () => {
    if (!duelSummary || duelAwarded) return;
    setDuelAwarded(true);
    if (duelSummary.winner === 'raz') {
      onAwardPoints('raz', 30, '¡Campeón de velocidad en números!', 'Թվերի արագության չեմպիոն');
      onFinishRound(30, 10);
    } else if (duelSummary.winner === 'profesora') {
      onAwardPoints('profesora', 30, '¡Récord de velocidad en números!', 'Թվերի արագության ռեկորդ');
      onFinishRound(10, 30);
    } else {
      onAwardPoints('raz', 20, '¡Empate de velocidad!', 'Արագության ոչ-ոքի');
      onAwardPoints('profesora', 20, '¡Empate de velocidad!', 'Արագության ոչ-ոքի');
      onFinishRound(20, 20);
    }
  };

  return (
    <div className="space-y-5">
      {/* Top Configuration Strip */}
      <div className="rounded-2xl bg-[#14161D] border border-white/10 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Format Toggle */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              disabled={phase === 'running'}
              onClick={() => {
                setSpeedMode('race');
                resetDuel();
              }}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold border cursor-pointer disabled:opacity-50 ${
                speedMode === 'race'
                  ? 'bg-orange-500 text-black border-orange-400'
                  : 'bg-[#1B1E29] text-zinc-300 border-white/10 hover:bg-[#252A38]'
              }`}
            >
              <Flag className="w-4 h-4" />
              <span>Carrera por tiempo</span>
            </button>
            <button
              type="button"
              disabled={phase === 'running'}
              onClick={() => {
                setSpeedMode('sprint');
                resetDuel();
              }}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold border cursor-pointer disabled:opacity-50 ${
                speedMode === 'sprint'
                  ? 'bg-amber-500 text-black border-amber-400'
                  : 'bg-[#1B1E29] text-zinc-300 border-white/10 hover:bg-[#252A38]'
              }`}
            >
              <Zap className="w-4 h-4" />
              <span>Sprint contrarreloj</span>
            </button>
          </div>

          {/* Range Selector */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs text-zinc-400 mr-1">Rango:</span>
            {([20, 50, 100, 1000] as const).map((r) => (
              <button
                key={r}
                type="button"
                disabled={phase === 'running'}
                onClick={() => {
                  setMaxRange(r);
                  setDeck(generateSpeedDeck(r, 40));
                  resetDuel();
                }}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-mono font-bold cursor-pointer disabled:opacity-50 ${
                  maxRange === r
                    ? 'bg-orange-500/25 text-orange-200 border border-orange-500/50'
                    : 'bg-[#1B1E29] text-zinc-300 border border-white/10 hover:bg-[#252A38]'
                }`}
              >
                1–{r}
              </button>
            ))}
          </div>

          {/* Target Count or Sprint Duration */}
          <div className="flex items-center gap-1.5">
            {speedMode === 'race' ? (
              <>
                <span className="text-xs text-zinc-400 mr-1">Meta:</span>
                {([10, 15, 20] as const).map((n) => (
                  <button
                    key={n}
                    type="button"
                    disabled={phase === 'running'}
                    onClick={() => {
                      setRaceTarget(n);
                      resetDuel();
                    }}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-mono font-bold cursor-pointer disabled:opacity-50 ${
                      raceTarget === n
                        ? 'bg-amber-500/25 text-amber-200 border border-amber-500/50'
                        : 'bg-[#1B1E29] text-zinc-300 border border-white/10'
                    }`}
                  >
                    {n} núm.
                  </button>
                ))}
              </>
            ) : (
              <>
                <span className="text-xs text-zinc-400 mr-1">Tiempo:</span>
                {([15, 30, 60] as const).map((sec) => (
                  <button
                    key={sec}
                    type="button"
                    disabled={phase === 'running'}
                    onClick={() => {
                      setSprintSeconds(sec);
                      setRemainingMs(sec * 1000);
                      resetDuel();
                    }}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-mono font-bold cursor-pointer disabled:opacity-50 ${
                      sprintSeconds === sec
                        ? 'bg-amber-500/25 text-amber-200 border border-amber-500/50'
                        : 'bg-[#1B1E29] text-zinc-300 border border-white/10'
                    }`}
                  >
                    {sec}s
                  </button>
                ))}
              </>
            )}
          </div>
        </div>

        {/* Side-by-Side Live Records Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-white/10">
          <div
            className={`p-3.5 rounded-xl border flex items-center justify-between ${
              activePlayer === 'raz'
                ? 'bg-orange-500/12 border-orange-500/45'
                : 'bg-[#191C26] border-white/5'
            }`}
          >
            <div>
              <div className="text-xs text-orange-400 font-semibold">RAZ 7</div>
              <div className="text-xs text-zinc-400">
                {razRecord ? 'Marca registrada' : activePlayer === 'raz' ? 'En pista ahora' : 'Esperando turno'}
              </div>
            </div>
            <div className="font-mono tabular-nums text-xl font-extrabold text-white">
              {razRecord
                ? speedMode === 'race'
                  ? formatSeconds(razRecord.timeMs)
                  : `${razRecord.count} núm.`
                : '—'}
            </div>
          </div>

          <div
            className={`p-3.5 rounded-xl border flex items-center justify-between ${
              activePlayer === 'profesora'
                ? 'bg-amber-500/12 border-amber-500/45'
                : 'bg-[#191C26] border-white/5'
            }`}
          >
            <div>
              <div className="text-xs text-amber-400 font-semibold">
                {state.mode === 'vs-ordenador' ? 'ORDENADOR' : 'PROFESORA'}
              </div>
              <div className="text-xs text-zinc-400">
                {profRecord
                  ? 'Marca registrada'
                  : activePlayer === 'profesora'
                  ? 'En pista ahora'
                  : 'Esperando turno'}
              </div>
            </div>
            <div className="font-mono tabular-nums text-xl font-extrabold text-white">
              {profRecord
                ? speedMode === 'race'
                  ? formatSeconds(profRecord.timeMs)
                  : `${profRecord.count} núm.`
                : '—'}
            </div>
          </div>
        </div>
      </div>

      {/* Main Chrono Arena Stage */}
      <div className="rounded-2xl bg-[#14161D] border border-amber-500/30 p-6 sm:p-8 space-y-6">
        {/* Chrono HUD */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            <Timer className="w-6 h-6 text-orange-400" />
            <div>
              <div className="text-xs text-zinc-400">Cronómetro en directo · {activePlayerName}</div>
              <div className="font-mono tabular-nums text-3xl sm:text-4xl font-extrabold text-white leading-none mt-0.5">
                {speedMode === 'race' ? formatSeconds(elapsedMs) : formatSeconds(remainingMs)}
              </div>
            </div>
          </div>

          <div className="text-right">
            <div className="text-xs text-zinc-400">
              {speedMode === 'race' ? 'Progreso de la carrera' : 'Números dichos'}
            </div>
            <div className="font-mono tabular-nums text-2xl sm:text-3xl font-extrabold text-amber-400">
              {speedMode === 'race'
                ? `${spokenNumbers.length} / ${raceTarget}`
                : `${spokenNumbers.length}`}
            </div>
          </div>
        </div>

        {/* IDLE STATE */}
        {phase === 'idle' && (
          <div className="py-8 text-center space-y-5">
            <div className="space-y-2">
              <p className="text-xs font-semibold text-amber-400 uppercase tracking-wider">
                Turno de {activePlayerName}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
                <EsText
                  text="¿Listo para hablar más rápido que el reloj?"
                  hy="Պատրա՞ստ ես ժամացույցից արագ խոսել։"
                  wordLevel={false}
                />
              </h2>
              <p className="text-sm text-zinc-300 max-w-xl mx-auto">
                <EsText
                  text={
                    speedMode === 'race'
                      ? `Di en voz alta ${raceTarget} números del 1 al ${maxRange} en español. Pulsa ¡Dicho! o la barra Espaciadora en cada número.`
                      : `Tienes ${sprintSeconds} segundos para decir en voz alta todos los números del 1 al ${maxRange} que puedas en español.`
                  }
                  hy={
                    speedMode === 'race'
                      ? `Բարձրաձայն իսպաներենով ասա ${raceTarget} թիվ՝ 1-ից ${maxRange} միջակայքում։ Ամեն թվից հետո սեղմիր «Ասացի՛» կամ Space։`
                      : `Ունես ${sprintSeconds} վայրկյան՝ 1-ից ${maxRange} միջակայքում որքան հնարավոր է շատ թվեր իսպաներենով ասելու համար։`
                  }
                />
              </p>
            </div>

            <button
              type="button"
              onClick={startRun}
              className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-orange-500 hover:bg-orange-400 text-black font-extrabold text-lg shadow-lg transition-transform active:scale-95 cursor-pointer"
            >
              <Play className="w-5 h-5 fill-current" />
              <span>¡EMPEZAR CRONÓMETRO!</span>
            </button>
          </div>
        )}

        {/* RUNNING STATE */}
        {phase === 'running' && (
          <div className="py-4 text-center space-y-6">
            {/* Progress bar for Race mode */}
            {speedMode === 'race' && (
              <div className="w-full h-2.5 rounded-full bg-[#1E222E] overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-orange-500 to-amber-400 transition-all duration-150"
                  style={{ width: `${Math.min(100, (spokenNumbers.length / raceTarget) * 100)}%` }}
                />
              </div>
            )}

            <div className="space-y-2">
              <p className="text-xs font-semibold text-zinc-400">
                <EsText
                  text="Di este número en voz alta en español:"
                  hy="Այս թիվը բարձրաձայն ասա իսպաներենով․"
                />
              </p>
              <div className="font-mono tabular-nums text-8xl sm:text-9xl font-black tracking-tight text-white drop-shadow-md select-none">
                {currentNumber}
              </div>

              {showTranslation && (
                <p className="text-base font-semibold text-amber-300">
                  {currentHy} ({currentNumber})
                </p>
              )}

              {showAnswer && (
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-200 font-bold text-lg">
                  <EsText text={currentEs} hy={currentHy} wordLevel={false} />
                  <button
                    type="button"
                    onClick={() => soundEngine.speakSpanish(currentEs)}
                    className="p-1 rounded bg-emerald-500/20 hover:bg-emerald-500/35 cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleSaidNumber}
                className="inline-flex items-center gap-2.5 px-8 py-4 rounded-xl bg-orange-500 hover:bg-orange-400 text-black font-extrabold text-lg shadow-lg transition-transform active:scale-95 cursor-pointer"
              >
                <CheckCircle2 className="w-5 h-5" />
                <span>¡DICHO! SIGUIENTE NÚMERO</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setCurrentIdx((idx) => idx + 1);
                  setShowAnswer(false);
                  setHintStep(0);
                }}
                className="px-4 py-4 rounded-xl bg-[#1F2330] hover:bg-[#292E40] border border-white/10 text-zinc-300 font-semibold text-sm cursor-pointer"
              >
                Cambiar número
              </button>
            </div>
            <p className="text-xs text-zinc-500">
              Consejo rápido: también puedes pulsar la tecla Espacio o Enter después de decir cada número.
            </p>
          </div>
        )}

        {/* FINISHED STATE */}
        {phase === 'finished' && (
          <div className="space-y-6">
            <div className="rounded-xl bg-[#1A1D28] border border-amber-500/35 p-6 text-center space-y-3">
              <Trophy className="w-10 h-10 text-amber-400 mx-auto" />
              <h3 className="font-display text-3xl font-extrabold text-white">
                ¡Meta superada, {activePlayerName}!
              </h3>
              <p className="text-base text-zinc-200">
                {speedMode === 'race' ? (
                  <>
                    Tiempo oficial:{' '}
                    <strong className="font-mono text-orange-400 text-2xl">
                      {formatSeconds(elapsedMs)}
                    </strong>{' '}
                    ({spokenNumbers.length} números ·{' '}
                    <span className="text-amber-300 font-mono">
                      {(elapsedMs / Math.max(1, spokenNumbers.length) / 1000).toFixed(2)} s/núm
                    </span>
                    )
                  </>
                ) : (
                  <>
                    Resultado oficial:{' '}
                    <strong className="font-mono text-orange-400 text-2xl">
                      {spokenNumbers.length} números
                    </strong>{' '}
                    en {sprintSeconds} segundos
                  </>
                )}
              </p>

              {/* Duel Verdict when BOTH players have finished */}
              {duelSummary ? (
                <div className="mt-4 p-4 rounded-xl bg-gradient-to-r from-orange-500/20 via-amber-500/15 to-orange-500/20 border border-amber-500/50 space-y-2">
                  <div className="inline-flex items-center gap-2 text-amber-300 font-bold text-lg">
                    <Crown className="w-5 h-5" />
                    <EsText text={duelSummary.titleEs} hy={duelSummary.titleHy} wordLevel={false} />
                  </div>
                  <p className="text-sm text-zinc-200">{duelSummary.detailEs}</p>
                  <div className="flex flex-wrap justify-center gap-2 pt-2">
                    {!duelAwarded && (
                      <button
                        type="button"
                        onClick={handleCrownDuel}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-orange-500 hover:bg-orange-400 text-black font-bold text-sm cursor-pointer"
                      >
                        <Sparkles className="w-4 h-4" /> Entregar puntos del duelo (+30)
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={resetDuel}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#222635] hover:bg-[#2C3144] text-white font-semibold text-sm border border-white/10 cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" /> Nueva revancha
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex flex-wrap justify-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={prepareOtherPlayerTurn}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-orange-500 hover:bg-orange-400 text-black font-extrabold text-sm cursor-pointer"
                  >
                    <Zap className="w-4 h-4" />
                    <span>
                      ¡Turno de {activePlayer === 'raz' ? 'PROFESORA' : 'RAZ 7'} para batir la marca!
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={startRun}
                    className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-[#222635] hover:bg-[#2C3144] text-zinc-200 font-semibold text-sm border border-white/10 cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" /> Repetir intento
                  </button>
                </div>
              )}
            </div>

            {/* Spoken Numbers Review Strip (click any number to hear Spanish + see Armenian) */}
            {spokenNumbers.length > 0 && (
              <div className="space-y-2">
                <p className="text-xs font-semibold text-zinc-400">
                  <EsText
                    text="Repasa los números de tu carrera (haz clic para escuchar o traducir):"
                    hy="Կրկնիր քո մրցավազքի թվերը (սեղմիր՝ լսելու կամ թարգմանելու համար)․"
                    wordLevel={false}
                  />
                </p>
                <div className="flex flex-wrap gap-2">
                  {spokenNumbers.map((num, idx) => {
                    const es = numberToSpanish(num);
                    const hy = numberToArmenian(num);
                    return (
                      <button
                        key={`${num}-${idx}`}
                        type="button"
                        onClick={() => soundEngine.speakSpanish(es)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1A1D28] hover:bg-orange-500/20 border border-white/10 text-xs cursor-pointer"
                        title={`${es} — ${hy}`}
                      >
                        <span className="font-mono font-bold text-orange-400">{num}</span>
                        <span className="text-zinc-200">{es}</span>
                        <Volume2 className="w-3 h-3 text-amber-400" />
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        <ProgressiveSupportBox
          hintStep={hintStep}
          hintEs={hintTextEs}
          hintHy={hintTextHy}
          choicesEs={choicesEs}
          answerEs={`${currentNumber} — ${currentEs}`}
          answerHy={currentHy}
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
          onListen={() => soundEngine.speakSpanish(currentEs)}
          onHowToPlay={onOpenRules}
          onNext={() => {
            soundEngine.playClick();
            if (phase === 'running') {
              setCurrentIdx((idx) => idx + 1);
              setShowAnswer(false);
              setHintStep(0);
            } else {
              startRun();
            }
          }}
          onSwapRoles={prepareOtherPlayerTurn}
        />
      </div>
    </div>
  );
};

