import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, Play, RotateCw, RotateCcw, Trophy, XCircle } from 'lucide-react';
import { ANLAM_CARKI_ITEMS } from '../../data/gamesData';
import { AnlamCarkiItem, GamePhase, TeamState } from '../../types/curriculum';
import { soundFX } from '../../utils/sound';

interface AnlamCarkiGameProps {
  teams: [TeamState, TeamState];
  onAwardTeam: (teamId: 'A' | 'B', points: number) => void;
  onExit: () => void;
}

const WHEEL_SEGMENTS: { label: AnlamCarkiItem['category']; color: string }[] = [
  { label: 'Söz Sanatları', color: '#2563EB' },
  { label: 'Sözcükte Anlam', color: '#059669' },
  { label: 'Deyim ve Atasözü', color: '#D97706' },
  { label: 'Cümlede Anlam', color: '#4F46E5' },
];

export const AnlamCarkiGame: React.FC<AnlamCarkiGameProps> = ({
  teams,
  onAwardTeam,
  onExit,
}) => {
  const [phase, setPhase] = useState<GamePhase>('TITLE_MENU');
  const [usedIds, setUsedIds] = useState<string[]>([]);
  const [rotation, setRotation] = useState<number>(0);
  const [spinning, setSpinning] = useState<boolean>(false);
  const [currentItem, setCurrentItem] = useState<AnlamCarkiItem | null>(null);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [activeTeam, setActiveTeam] = useState<'A' | 'B'>('A');
  const [roundScore, setRoundScore] = useState<{ A: number; B: number }>({ A: 0, B: 0 });

  const startGame = () => {
    setPhase('PLAYING');
    setUsedIds([]);
    setCurrentItem(null);
    setSelectedOpt(null);
    setActiveTeam('A');
    setRoundScore({ A: 0, B: 0 });
  };

  const spinWheel = () => {
    if (spinning) return;
    const remaining = ANLAM_CARKI_ITEMS.filter((i) => !usedIds.includes(i.id));
    if (remaining.length === 0) {
      setPhase('GAME_OVER');
      soundFX.playBell();
      return;
    }

    setSpinning(true);
    setCurrentItem(null);
    setSelectedOpt(null);
    soundFX.playTick();

    const chosenItem = remaining[Math.floor(Math.random() * remaining.length)];
    const segIdx = WHEEL_SEGMENTS.findIndex((s) => s.label === chosenItem.category);
    // Align pointer at top (0 deg) with segment center (each segment 90 deg)
    const targetAngle = 360 - (segIdx * 90 + 45);
    const extraSpins = 720 + Math.floor(Math.random() * 2) * 360;
    const nextRotation = rotation - (rotation % 360) + extraSpins + targetAngle;
    setRotation(nextRotation);

    window.setTimeout(() => {
      setSpinning(false);
      setCurrentItem(chosenItem);
      setUsedIds((prev) => [...prev, chosenItem.id]);
      soundFX.playTick();
    }, 900);
  };

  const handleAnswer = (optIdx: number) => {
    if (!currentItem || selectedOpt !== null) return;
    setSelectedOpt(optIdx);
    if (optIdx === currentItem.correctIndex) {
      soundFX.playCorrect();
      setRoundScore((p) => ({ ...p, [activeTeam]: p[activeTeam] + 15 }));
      onAwardTeam(activeTeam, 15);
    } else {
      soundFX.playWrong();
    }
  };

  const handleNextTurn = () => {
    if (usedIds.length >= ANLAM_CARKI_ITEMS.length) {
      setPhase('GAME_OVER');
      soundFX.playBell();
      return;
    }
    setCurrentItem(null);
    setSelectedOpt(null);
    setActiveTeam((t) => (t === 'A' ? 'B' : 'A'));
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
            Tema 01, 06, 07 · Edebiyat ve Anlam Yarışması
          </div>
          <h2 className="text-3xl font-semibold text-slate-900 dark:text-slate-50">
            Söz Sanatları ve Anlam Çarkı
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-300">
            {teams[0].name} ve {teams[1].name} sırayla çarkı çevirir; gelen kategorideki anlam veya söz sanatı sorusunu doğru yanıtlayan takım +15 puan kazanır.
          </p>
        </div>

        <button
          type="button"
          onClick={startGame}
          className="min-h-[54px] px-8 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold inline-flex items-center gap-2"
        >
          <Play className="w-5 h-5" />
          <span>Yarışmayı Başlat</span>
        </button>
      </div>
    );
  }

  if (phase === 'GAME_OVER') {
    return (
      <div className="max-w-2xl mx-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center space-y-6">
        <Trophy className="w-12 h-12 text-amber-500 mx-auto" />
        <h2 className="text-3xl font-semibold text-slate-900 dark:text-slate-50">
          Çark Yarışması Tamamlandı
        </h2>

        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
            <div className="text-sm text-slate-500 dark:text-slate-400">{teams[0].name}</div>
            <div className="text-3xl font-bold font-mono-nums text-blue-600 dark:text-sky-400 mt-1">
              +{roundScore.A}
            </div>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
            <div className="text-sm text-slate-500 dark:text-slate-400">{teams[1].name}</div>
            <div className="text-3xl font-bold font-mono-nums text-emerald-600 dark:text-emerald-400 mt-1">
              +{roundScore.B}
            </div>
          </div>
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
    <div className="max-w-5xl mx-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-6">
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
          Kalan Soru: {ANLAM_CARKI_ITEMS.length - usedIds.length} / {ANLAM_CARKI_ITEMS.length}
        </div>

        <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
          Sıra: {currentTeamName} · {roundScore.A} - {roundScore.B}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Interactive Spinning Wheel */}
        <div className="lg:col-span-5 flex flex-col items-center gap-5">
          <div className="relative w-64 h-64 sm:w-72 sm:h-72 flex items-center justify-center">
            {/* Pointer */}
            <div
              className="absolute -top-3 left-1/2 -translate-x-1/2 z-10 w-0 h-0 border-l-[12px] border-r-[12px] border-t-[20px] border-l-transparent border-r-transparent border-t-slate-900 dark:border-t-white"
              aria-hidden="true"
            />
            <svg
              viewBox="0 0 200 200"
              className="w-full h-full drop-shadow-md"
              style={{
                transform: `rotate(${rotation}deg)`,
                transition: 'transform 900ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              {/* 4 quadrants */}
              <path d="M100,100 L100,4 A96,96 0 0,1 196,100 Z" fill="#2563EB" />
              <path d="M100,100 L196,100 A96,96 0 0,1 100,196 Z" fill="#059669" />
              <path d="M100,100 L100,196 A96,96 0 0,1 4,100 Z" fill="#D97706" />
              <path d="M100,100 L4,100 A96,96 0 0,1 100,4 Z" fill="#4F46E5" />

              <circle cx="100" cy="100" r="96" fill="none" stroke="#FFFFFF" strokeWidth="4" />
              <line x1="100" y1="4" x2="100" y2="196" stroke="#FFFFFF" strokeWidth="3" />
              <line x1="4" y1="100" x2="196" y2="100" stroke="#FFFFFF" strokeWidth="3" />

              <text x="142" y="64" fill="#FFFFFF" fontSize="10" fontWeight="700" textAnchor="middle">
                Söz Sanatları
              </text>
              <text x="142" y="142" fill="#FFFFFF" fontSize="10" fontWeight="700" textAnchor="middle">
                Sözcük Anlamı
              </text>
              <text x="58" y="142" fill="#FFFFFF" fontSize="10" fontWeight="700" textAnchor="middle">
                Deyim / Atasözü
              </text>
              <text x="58" y="64" fill="#FFFFFF" fontSize="10" fontWeight="700" textAnchor="middle">
                Cümlede Anlam
              </text>

              <circle cx="100" cy="100" r="20" fill="#0F172A" stroke="#FFFFFF" strokeWidth="3" />
            </svg>
          </div>

          <button
            type="button"
            disabled={spinning || currentItem !== null}
            onClick={spinWheel}
            className="min-h-[52px] px-7 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold flex items-center gap-2 disabled:opacity-45 transition-colors"
          >
            <RotateCw className={`w-5 h-5 ${spinning ? 'animate-spin' : ''}`} />
            <span>{spinning ? 'Çark Dönüyor...' : 'Çarkı Çevir'}</span>
          </button>
        </div>

        {/* Question Card Stage */}
        <div className="lg:col-span-7">
          {!currentItem ? (
            <div className="rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-10 text-center space-y-2">
              <div className="text-lg font-semibold text-slate-800 dark:text-slate-200">
                Sıra {currentTeamName} Grubunda
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Soruyu açmak için soldaki “Çarkı Çevir” düğmesine dokunun.
              </p>
            </div>
          ) : (
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-6 space-y-5">
              <div className="text-xs font-semibold text-blue-600 dark:text-sky-400">
                Kategori: {currentItem.category}
              </div>

              {currentItem.quote && (
                <blockquote className="text-xl font-medium text-slate-900 dark:text-slate-100 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
                  “{currentItem.quote}”
                </blockquote>
              )}

              <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                {currentItem.question}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {currentItem.options.map((opt, idx) => {
                  const answered = selectedOpt !== null;
                  const isSelected = selectedOpt === idx;
                  const isCorrect = idx === currentItem.correctIndex;

                  let style =
                    'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800';
                  if (answered) {
                    if (isCorrect) {
                      style =
                        'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-200';
                    } else if (isSelected) {
                      style =
                        'border-red-600 bg-red-50 dark:bg-red-950/60 text-red-900 dark:text-red-200';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={answered}
                      onClick={() => handleAnswer(idx)}
                      className={`min-h-[54px] p-3.5 rounded-xl border text-left font-medium flex items-center gap-2.5 transition-colors ${style}`}
                    >
                      <span className="font-mono-nums font-bold shrink-0">
                        {['A', 'B', 'C', 'D'][idx]})
                      </span>
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>

              {selectedOpt !== null && (
                <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-2.5">
                    {selectedOpt === currentItem.correctIndex ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 mt-0.5 shrink-0" />
                    ) : (
                      <XCircle className="w-5 h-5 text-red-600 dark:text-red-400 mt-0.5 shrink-0" />
                    )}
                    <p className="text-sm text-slate-700 dark:text-slate-300">
                      {currentItem.explanation}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleNextTurn}
                    className="min-h-[46px] px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold whitespace-nowrap shrink-0"
                  >
                    {usedIds.length >= ANLAM_CARKI_ITEMS.length ? 'Yarışmayı Bitir' : 'Sıradaki Tur'}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
