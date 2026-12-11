import React, { useState } from 'react';
import { Disc3, Gamepad2, Layers, Puzzle, SearchCheck } from 'lucide-react';
import wordWorkshopImg from '../assets/images/word_workshop_game_1796969888853.jpg';
import { GameId, TeamState } from '../types/curriculum';
import { AnlamCarkiGame } from './games/AnlamCarkiGame';
import { EkKokGame } from './games/EkKokGame';
import { SozcukTuruGame } from './games/SozcukTuruGame';
import { YazimDedektifiGame } from './games/YazimDedektifiGame';

interface GamesHubProps {
  teams: [TeamState, TeamState];
  onAwardTeam: (teamId: 'A' | 'B', points: number) => void;
}

const GAME_CARDS: {
  id: GameId;
  title: string;
  meta: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    id: 'ek-kok',
    title: 'Ek ve Kök Atölyesi',
    meta: 'Tema 02 · 10 Soru · Yapım/Çekim Eki',
    description:
      'Sözcüklerin kök türünü ve yapım-çekim eklerini inceleyip basit, türemiş ve birleşik yapıları ayırt edin.',
    icon: Puzzle,
  },
  {
    id: 'sozcuk-turu',
    title: 'Sözcük Türü Ayrıştırma',
    meta: 'Tema 03–06 · 12 Cümle · İsim / Sıfat / Zamir / Edat',
    description:
      'Cümle içinde vurgulanan sözcüğün hangi görevde kullanıldığını tahtadaki büyük butonlarla hızlıca seçin.',
    icon: Layers,
  },
  {
    id: 'yazim-dedektifi',
    title: 'Yazım Yanlışı Dedektifi',
    meta: 'Tema 08 · 9 Vaka · de/ki/mi ve Noktalama',
    description:
      'Cümledeki yazım hatasını doğrudan sözcüğün üzerine dokunarak yakalayın veya hatasız cümleyi onaylayın.',
    icon: SearchCheck,
  },
  {
    id: 'anlam-carki',
    title: 'Söz Sanatları ve Anlam Çarkı',
    meta: 'Tema 01, 06, 07 · 10 Soru · 2 Takım Çarkı',
    description:
      'Çarkı çevirin; gelen kategorideki benzetme, kişileştirme, deyim veya cümle anlamı sorusunu yanıtlayın.',
    icon: Disc3,
  },
];

export const GamesHub: React.FC<GamesHubProps> = ({ teams, onAwardTeam }) => {
  const [activeGame, setActiveGame] = useState<GameId | null>(null);
  const [imgFailed, setImgFailed] = useState<boolean>(false);

  if (activeGame === 'ek-kok') {
    return (
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <EkKokGame teams={teams} onAwardTeam={onAwardTeam} onExit={() => setActiveGame(null)} />
      </section>
    );
  }
  if (activeGame === 'sozcuk-turu') {
    return (
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <SozcukTuruGame teams={teams} onAwardTeam={onAwardTeam} onExit={() => setActiveGame(null)} />
      </section>
    );
  }
  if (activeGame === 'yazim-dedektifi') {
    return (
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <YazimDedektifiGame
          teams={teams}
          onAwardTeam={onAwardTeam}
          onExit={() => setActiveGame(null)}
        />
      </section>
    );
  }
  if (activeGame === 'anlam-carki') {
    return (
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <AnlamCarkiGame teams={teams} onAwardTeam={onAwardTeam} onExit={() => setActiveGame(null)} />
      </section>
    );
  }

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Banner Split */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center space-y-3">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Sınıf İçi Etkileşimli Oyunlar · Takım Skoruna Bağlı
          </div>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
            6. Sınıf Türkçe Oyun Alanı
          </h1>
          <p className="text-base text-slate-600 dark:text-slate-300 max-w-xl">
            Ders sonu pekiştirme veya grup yarışmaları için tasarlanmış 4 akıllı tahta oyunu. Kazanılan puanlar doğrudan sınıf takım tablosuna işlenir.
          </p>
          <div className="pt-2 flex flex-wrap items-center gap-6 text-sm font-medium text-slate-700 dark:text-slate-300">
            <span>
              {teams[0].name}:{' '}
              <strong className="font-mono-nums text-blue-600 dark:text-sky-400">
                {teams[0].score} Puan
              </strong>
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {teams[1].name}:{' '}
              <strong className="font-mono-nums text-emerald-600 dark:text-emerald-400">
                {teams[1].score} Puan
              </strong>
            </span>
          </div>
        </div>

        <div className="lg:col-span-5 bg-slate-100 dark:bg-slate-950 min-h-[200px]">
          {!imgFailed ? (
            <img
              src={wordWorkshopImg}
              alt="Sınıf oyun blokları görseli"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center p-8 text-slate-500">
              <Gamepad2 className="w-12 h-12" />
            </div>
          )}
        </div>
      </div>

      {/* 4 Game Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {GAME_CARDS.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.id}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-col justify-between gap-6"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {card.meta}
                  </span>
                  <Icon className="w-5 h-5 text-blue-600 dark:text-sky-400 shrink-0" />
                </div>
                <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-50">
                  {card.title}
                </h2>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  {card.description}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setActiveGame(card.id)}
                className="min-h-[48px] px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold w-fit transition-colors whitespace-nowrap shrink-0"
              >
                Oyunu Aç
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
};
