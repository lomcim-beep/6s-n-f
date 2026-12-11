import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, Play, RotateCcw, SearchCheck, Trophy, XCircle } from 'lucide-react';
import { YAZIM_DEDEKTIFI_ITEMS } from '../../data/gamesData';
import { GamePhase, TeamState } from '../../types/curriculum';
import { soundFX } from '../../utils/sound';

interface YazimDedektifiGameProps {
  teams: [TeamState, TeamState];
  onAwardTeam: (teamId: 'A' | 'B', points: number) => void;
  onExit: () => void;
}

export const YazimDedektifiGame: React.FC<YazimDedektifiGameProps> = ({
  teams,
  onAwardTeam,
  onExit,
}) => {
  const [phase, setPhase] = useState<GamePhase>('TITLE_MENU');
  const [mode, setMode] = useState<'solo' | 'duel'>('duel');
  const [index, setIndex] = useState<number>(0);
  const [clickedTokenIdx, setClickedTokenIdx] = useState<number | 'NO_ERROR' | null>(null);
  const [activeTeam, setActiveTeam] = useState<'A' | 'B'>('A');
  const [roundScore, setRoundScore] = useState<{ A: number; B: number; solo: number }>({
    A: 0,
    B: 0,
    solo: 0,
  });
  const [correctCount, setCorrectCount] = useState<number>(0);

  const items = YAZIM_DEDEKTIFI_ITEMS;
  const current = items[index];

  const startGame = () => {
    setPhase('PLAYING');
    setIndex(0);
    setClickedTokenIdx(null);
    setActiveTeam('A');
    setRoundScore({ A: 0, B: 0, solo: 0 });
    setCorrectCount(0);
  };

  const evaluateChoice = (choice: number | 'NO_ERROR') => {
    if (clickedTokenIdx !== null) return;
    setClickedTokenIdx(choice);

    let isCorrect = false;
    if (choice === 'NO_ERROR') {
      isCorrect = !current.hasError;
    } else {
      isCorrect = Boolean(current.tokens[choice]?.isError);
    }

    if (isCorrect) {
      soundFX.playCorrect();
      setCorrectCount((c) => c + 1);
      if (mode === 'duel') {
        setRoundScore((p) => ({ ...p, [activeTeam]: p[activeTeam] + 10 }));
        onAwardTeam(activeTeam, 10);
      } else {
        setRoundScore((p) => ({ ...p, solo: p.solo + 10 }));
      }
    } else {
      soundFX.playWrong();
    }
  };

  const handleNext = () => {
    if (index + 1 >= items.length) {
      setPhase('GAME_OVER');
      soundFX.playBell();
    } else {
      setIndex((i) => i + 1);
      setClickedTokenIdx(null);
      if (mode === 'duel') {
        setActiveTeam((t) => (t === 'A' ? 'B' : 'A'));
      }
    }
  };

  if (phase === 'TITLE_MENU') {
    return (
      <div className="max-w-3xl mx-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 space-y-6">
        <button
          type="button"
          onClick={onExit}
          className="min-h-[44px] px-3 py-1.5 rounded-lg text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 inline-flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Oyunlara Dön</span>
        </button>

        <div className="space-y-2">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Tema 08 · Yazım Kuralları ve Noktalama
          </div>
          <h2 className="text-3xl font-semibold text-slate-900 dark:text-slate-50">
            Yazım Yanlışı Dedektifi
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-300">
            Cümlede yazım yanlışı varsa doğrudan hatalı sözcüğe tahtada dokunun; cümle tamamen doğruysa alttaki “Yazım Yanlışı Yok” düğmesini seçin.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setMode('duel')}
            className={`min-h-[60px] p-4 rounded-xl border text-left ${
              mode === 'duel'
                ? 'border-blue-600 bg-blue-50 dark:bg-sky-950/40 text-blue-900 dark:text-sky-100'
                : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
            }`}
          >
            <div className="font-semibold">2 Takım Düellosu</div>
            <div className="text-xs opacity-80 mt-0.5">
              {teams[0].name} vs {teams[1].name}
            </div>
          </button>
          <button
            type="button"
            onClick={() => setMode('solo')}
            className={`min-h-[60px] p-4 rounded-xl border text-left ${
              mode === 'solo'
                ? 'border-blue-600 bg-blue-50 dark:bg-sky-950/40 text-blue-900 dark:text-sky-100'
                : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
            }`}
          >
            <div className="font-semibold">Sınıf Ortak Oyunu</div>
            <div className="text-xs opacity-80 mt-0.5">9 dedektif vakası</div>
          </button>
        </div>

        <button
          type="button"
          onClick={startGame}
          className="min-h-[54px] px-8 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold inline-flex items-center gap-2"
        >
          <Play className="w-5 h-5" />
          <span>Oyunu Başlat</span>
        </button>
      </div>
    );
  }

  if (phase === 'GAME_OVER') {
    return (
      <div className="max-w-2xl mx-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center space-y-6">
        <Trophy className="w-12 h-12 text-amber-500 mx-auto" />
        <div className="space-y-1">
          <h2 className="text-3xl font-semibold text-slate-900 dark:text-slate-50">
            İnceleme Tamamlandı
          </h2>
          <p className="text-slate-600 dark:text-slate-300">
            {items.length} cümleden {correctCount} tanesi doğru tespit edildi.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={startGame}
            className="min-h-[48px] px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold inline-flex items-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Tekrar Oyna</span>
          </button>
          <button
            type="button"
            onClick={onExit}
            className="min-h-[48px] px-6 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold"
          >
            Oyunlara Dön
          </button>
        </div>
      </div>
    );
  }

  const answered = clickedTokenIdx !== null;
  const userGotItRight =
    clickedTokenIdx === 'NO_ERROR'
      ? !current.hasError
      : typeof clickedTokenIdx === 'number' && Boolean(current.tokens[clickedTokenIdx]?.isError);
  const currentTeamName = activeTeam === 'A' ? teams[0].name : teams[1].name;

  return (
    <div className="max-w-4xl mx-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
        <button
          type="button"
          onClick={onExit}
          className="min-h-[40px] px-3 py-1.5 rounded-lg text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 inline-flex items-center gap-1.5"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Çık</span>
        </button>

        <div className="text-sm font-medium text-slate-600 dark:text-slate-300 font-mono-nums">
          Vaka {index + 1} / {items.length} · {current.ruleTag}
        </div>

        <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
          {mode === 'duel'
            ? `Sıra: ${currentTeamName} · ${roundScore.A} - ${roundScore.B}`
            : `Puan: ${roundScore.solo}`}
        </div>
      </div>

      <div className="space-y-2 text-center">
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
          Yazım yanlışı bulunan sözcüğe dokunun (veya aşağıdan doğru olduğunu belirtin):
        </p>

        <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 flex flex-wrap items-center justify-center gap-2.5">
          {current.tokens.map((tok, tIdx) => {
            const isPicked = clickedTokenIdx === tIdx;
            const isErrorTok = Boolean(tok.isError);

            let btnClass =
              'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-sky-950/40';
            if (answered) {
              if (isErrorTok) {
                btnClass =
                  'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-200 ring-2 ring-emerald-500/30';
              } else if (isPicked) {
                btnClass =
                  'border-red-600 bg-red-50 dark:bg-red-950/60 text-red-900 dark:text-red-200';
              }
            }

            return (
              <button
                key={tIdx}
                type="button"
                disabled={answered}
                onClick={() => evaluateChoice(tIdx)}
                className={`min-h-[54px] px-4 py-2.5 rounded-xl border text-xl sm:text-2xl font-medium transition-colors ${btnClass}`}
              >
                <span>{tok.text}</span>
                {answered && isErrorTok && tok.correction && (
                  <span className="block text-xs font-semibold text-emerald-700 dark:text-emerald-300 mt-0.5">
                    Doğrusu: {tok.correction}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex justify-center">
        <button
          type="button"
          disabled={answered}
          onClick={() => evaluateChoice('NO_ERROR')}
          className={`min-h-[54px] px-6 py-3 rounded-xl border font-semibold inline-flex items-center gap-2 transition-colors ${
            answered && !current.hasError
              ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-200'
              : answered && clickedTokenIdx === 'NO_ERROR' && current.hasError
              ? 'border-red-600 bg-red-50 dark:bg-red-950/50 text-red-900 dark:text-red-200'
              : 'border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 hover:bg-slate-200 dark:hover:bg-slate-700'
          }`}
        >
          <SearchCheck className="w-5 h-5" />
          <span>Bu Cümlede Yazım Yanlışı Yok</span>
        </button>
      </div>

      {answered && (
        <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-2.5">
            {userGotItRight ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 mt-0.5 shrink-0" />
            ) : (
              <XCircle className="w-5 h-5 text-red-600 dark:text-red-400 mt-0.5 shrink-0" />
            )}
            <div>
              <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {userGotItRight ? 'Doğru Tespit (+10 Puan)' : 'Dikkat! Kural İncelemesi'}
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-300">{current.explanation}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleNext}
            className="min-h-[48px] px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold whitespace-nowrap shrink-0"
          >
            {index + 1 >= items.length ? 'Sonucu Gör' : 'Sonraki Vaka'}
          </button>
        </div>
      )}
    </div>
  );
};
