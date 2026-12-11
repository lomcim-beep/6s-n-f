import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, Play, RotateCcw, Trophy, XCircle } from 'lucide-react';
import { EK_KOK_ITEMS } from '../../data/gamesData';
import { GamePhase, TeamState } from '../../types/curriculum';
import { soundFX } from '../../utils/sound';

interface EkKokGameProps {
  teams: [TeamState, TeamState];
  onAwardTeam: (teamId: 'A' | 'B', points: number) => void;
  onExit: () => void;
}

export const EkKokGame: React.FC<EkKokGameProps> = ({ teams, onAwardTeam, onExit }) => {
  const [phase, setPhase] = useState<GamePhase>('TITLE_MENU');
  const [mode, setMode] = useState<'solo' | 'duel'>('duel');
  const [index, setIndex] = useState<number>(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [roundScore, setRoundScore] = useState<{ A: number; B: number; solo: number }>({
    A: 0,
    B: 0,
    solo: 0,
  });
  const [activeTeam, setActiveTeam] = useState<'A' | 'B'>('A');
  const [correctCount, setCorrectCount] = useState<number>(0);

  const items = EK_KOK_ITEMS;
  const current = items[index];

  const startGame = () => {
    setPhase('PLAYING');
    setIndex(0);
    setSelectedOpt(null);
    setRoundScore({ A: 0, B: 0, solo: 0 });
    setActiveTeam('A');
    setCorrectCount(0);
  };

  const handleAnswer = (optIdx: number) => {
    if (selectedOpt !== null) return;
    setSelectedOpt(optIdx);
    const isCorrect = optIdx === current.correctOptionIndex;

    if (isCorrect) {
      soundFX.playCorrect();
      setCorrectCount((c) => c + 1);
      if (mode === 'duel') {
        setRoundScore((prev) => ({
          ...prev,
          [activeTeam]: prev[activeTeam] + 10,
        }));
        onAwardTeam(activeTeam, 10);
      } else {
        setRoundScore((prev) => ({ ...prev, solo: prev.solo + 10 }));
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
      setSelectedOpt(null);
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
            Tema 02 · Sözcükte Yapı Oyunu
          </div>
          <h2 className="text-3xl font-semibold text-slate-900 dark:text-slate-50">
            Ek ve Kök Atölyesi
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-300">
            Tahtadaki sözcüklerin kökünü ve eklerini inceleyin; yapım eki mi çekim eki mi, basit mi türemiş mi olduğunu belirleyin. Her doğru yanıt +10 puan kazandırır.
          </p>
        </div>

        <div className="space-y-2">
          <span className="text-sm font-semibold text-slate-700 dark:text-slate-300 block">
            Oyun Modu Seçin
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setMode('duel')}
              className={`min-h-[60px] p-4 rounded-xl border text-left transition-colors ${
                mode === 'duel'
                  ? 'border-blue-600 bg-blue-50 dark:bg-sky-950/40 text-blue-900 dark:text-sky-100'
                  : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
              }`}
            >
              <div className="font-semibold">2 Takım Düellosu</div>
              <div className="text-xs opacity-80 mt-0.5">
                {teams[0].name} ve {teams[1].name} sırayla yarışır
              </div>
            </button>
            <button
              type="button"
              onClick={() => setMode('solo')}
              className={`min-h-[60px] p-4 rounded-xl border text-left transition-colors ${
                mode === 'solo'
                  ? 'border-blue-600 bg-blue-50 dark:bg-sky-950/40 text-blue-900 dark:text-sky-100'
                  : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
              }`}
            >
              <div className="font-semibold">Sınıf Ortak Oyunu</div>
              <div className="text-xs opacity-80 mt-0.5">
                Tüm sınıf birlikte 10 soruyu çözer
              </div>
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={startGame}
          className="min-h-[54px] w-full sm:w-auto px-8 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold flex items-center justify-center gap-2 transition-colors"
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
            Atölye Tamamlandı
          </h2>
          <p className="text-slate-600 dark:text-slate-300">
            Toplam {items.length} sorudan {correctCount} tanesi doğru yanıtlandı.
          </p>
        </div>

        {mode === 'duel' ? (
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              <div className="text-sm font-medium text-slate-500 dark:text-slate-400">{teams[0].name}</div>
              <div className="text-3xl font-bold font-mono-nums text-blue-600 dark:text-sky-400 mt-1">
                +{roundScore.A}
              </div>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              <div className="text-sm font-medium text-slate-500 dark:text-slate-400">{teams[1].name}</div>
              <div className="text-3xl font-bold font-mono-nums text-emerald-600 dark:text-emerald-400 mt-1">
                +{roundScore.B}
              </div>
            </div>
          </div>
        ) : (
          <div className="p-5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
            <div className="text-sm text-slate-500 dark:text-slate-400">Kazanılan Puan</div>
            <div className="text-4xl font-bold font-mono-nums text-blue-600 dark:text-sky-400 mt-1">
              {roundScore.solo} Puan
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={startGame}
            className="min-h-[48px] px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold flex items-center gap-2"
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
      {/* HUD */}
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
          Soru {index + 1} / {items.length}
        </div>

        <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
          {mode === 'duel'
            ? `Sıra: ${currentTeamName} · Bu Oyun: ${roundScore.A} - ${roundScore.B}`
            : `Puan: ${roundScore.solo}`}
        </div>
      </div>

      {/* Tactile Morpheme Blocks */}
      <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-6 text-center space-y-4">
        <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
          İncelenen Sözcük
        </div>
        <div className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
          {current.word}
        </div>

        {selectedOpt !== null && (
          <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
            <div className="px-4 py-2 rounded-lg bg-blue-600 text-white font-semibold text-base">
              Kök: {current.root} ({current.rootType})
            </div>
            {current.suffixes.map((suf, i) => (
              <div
                key={i}
                className="px-4 py-2 rounded-lg bg-slate-200 dark:bg-slate-800 text-slate-900 dark:text-slate-100 font-semibold text-base"
              >
                Ek: {suf}
              </div>
            ))}
          </div>
        )}
      </div>

      <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
        {current.suffixQuestion}
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {current.suffixOptions.map((opt, idx) => {
          const answered = selectedOpt !== null;
          const isSelected = selectedOpt === idx;
          const isCorrect = idx === current.correctOptionIndex;

          let style =
            'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800';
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
              key={idx}
              type="button"
              onClick={() => handleAnswer(idx)}
              disabled={answered}
              className={`min-h-[60px] p-4 rounded-xl border text-left text-base font-medium transition-colors flex items-center gap-3 ${style}`}
            >
              <span className="font-mono-nums font-bold shrink-0">{['A', 'B', 'C', 'D'][idx]})</span>
              <span>{opt}</span>
            </button>
          );
        })}
      </div>

      {selectedOpt !== null && (
        <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-2.5">
            {selectedOpt === current.correctOptionIndex ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 mt-0.5 shrink-0" />
            ) : (
              <XCircle className="w-5 h-5 text-red-600 dark:text-red-400 mt-0.5 shrink-0" />
            )}
            <div>
              <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {selectedOpt === current.correctOptionIndex ? 'Doğru Çözüm (+10 Puan)' : 'Yanlış Seçim'}
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-300">{current.explanation}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleNext}
            className="min-h-[48px] px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold whitespace-nowrap shrink-0"
          >
            {index + 1 >= items.length ? 'Sonucu Gör' : 'Sonraki Sözcük'}
          </button>
        </div>
      )}
    </div>
  );
};
