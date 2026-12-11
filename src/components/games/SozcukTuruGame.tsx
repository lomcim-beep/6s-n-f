import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, Play, RotateCcw, Trophy, XCircle } from 'lucide-react';
import { SOZCUK_TURU_ITEMS } from '../../data/gamesData';
import { GamePhase, SozcukTuruItem, TeamState } from '../../types/curriculum';
import { soundFX } from '../../utils/sound';

interface SozcukTuruGameProps {
  teams: [TeamState, TeamState];
  onAwardTeam: (teamId: 'A' | 'B', points: number) => void;
  onExit: () => void;
}

const CATEGORIES: SozcukTuruItem['category'][] = [
  'İsim (Ad)',
  'Sıfat (Ön Ad)',
  'Zamir (Adıl)',
  'Edat / Bağlaç',
];

export const SozcukTuruGame: React.FC<SozcukTuruGameProps> = ({
  teams,
  onAwardTeam,
  onExit,
}) => {
  const [phase, setPhase] = useState<GamePhase>('TITLE_MENU');
  const [mode, setMode] = useState<'solo' | 'duel'>('duel');
  const [index, setIndex] = useState<number>(0);
  const [picked, setPicked] = useState<SozcukTuruItem['category'] | null>(null);
  const [activeTeam, setActiveTeam] = useState<'A' | 'B'>('A');
  const [roundScore, setRoundScore] = useState<{ A: number; B: number; solo: number }>({
    A: 0,
    B: 0,
    solo: 0,
  });
  const [correctCount, setCorrectCount] = useState<number>(0);

  const items = SOZCUK_TURU_ITEMS;
  const current = items[index];

  const startGame = () => {
    setPhase('PLAYING');
    setIndex(0);
    setPicked(null);
    setActiveTeam('A');
    setRoundScore({ A: 0, B: 0, solo: 0 });
    setCorrectCount(0);
  };

  const handlePick = (cat: SozcukTuruItem['category']) => {
    if (picked !== null) return;
    setPicked(cat);
    if (cat === current.category) {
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
      setPicked(null);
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
            Tema 03, 04, 05, 06 · Sözcük Türleri
          </div>
          <h2 className="text-3xl font-semibold text-slate-900 dark:text-slate-50">
            Sözcük Türü Ayrıştırma
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-300">
            Cümle içinde vurgulanan sözcüğün görevine göre İsim, Sıfat, Zamir veya Edat/Bağlaç olup olmadığını seçin.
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
            <div className="text-xs opacity-80 mt-0.5">12 cümlelik ortak alıştırma</div>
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
            Tur Tamamlandı
          </h2>
          <p className="text-slate-600 dark:text-slate-300">
            {items.length} cümleden {correctCount} tanesi doğru sınıflandırıldı.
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
          Cümle {index + 1} / {items.length}
        </div>

        <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
          {mode === 'duel'
            ? `Sıra: ${currentTeamName} · ${roundScore.A} - ${roundScore.B}`
            : `Puan: ${roundScore.solo}`}
        </div>
      </div>

      {/* Target Sentence */}
      <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-8 text-center">
        <p className="text-2xl sm:text-3xl font-medium text-slate-900 dark:text-slate-100 leading-relaxed">
          {current.before}
          <span className="inline-block px-2.5 py-0.5 mx-0.5 rounded-lg bg-amber-200/80 dark:bg-amber-500/30 text-slate-950 dark:text-amber-100 font-bold underline decoration-2 underline-offset-4">
            {current.target}
          </span>
          {current.after}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {CATEGORIES.map((cat) => {
          const answered = picked !== null;
          const isSelected = picked === cat;
          const isCorrect = cat === current.category;

          let style =
            'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 hover:bg-blue-50 dark:hover:bg-sky-950/40 hover:border-blue-400';
          if (answered) {
            if (isCorrect) {
              style =
                'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-200';
            } else if (isSelected) {
              style =
                'border-red-600 bg-red-50 dark:bg-red-950/50 text-red-900 dark:text-red-200';
            }
          }

          return (
            <button
              key={cat}
              type="button"
              onClick={() => handlePick(cat)}
              disabled={answered}
              className={`min-h-[68px] p-5 rounded-xl border text-lg font-semibold transition-colors text-center ${style}`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {picked !== null && (
        <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-2.5">
            {picked === current.category ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 mt-0.5 shrink-0" />
            ) : (
              <XCircle className="w-5 h-5 text-red-600 dark:text-red-400 mt-0.5 shrink-0" />
            )}
            <div>
              <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {picked === current.category ? 'Doğru Tür (+10 Puan)' : `Doğru Yanıt: ${current.category}`}
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-300">{current.explanation}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleNext}
            className="min-h-[48px] px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold whitespace-nowrap shrink-0"
          >
            {index + 1 >= items.length ? 'Sonucu Gör' : 'Sonraki Cümle'}
          </button>
        </div>
      )}
    </div>
  );
};
