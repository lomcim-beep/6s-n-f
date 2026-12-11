import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  Download,
  Gamepad2,
  Moon,
  PenTool,
  Sun,
  Type,
  Volume2,
  VolumeX,
  Wrench,
} from 'lucide-react';
import heroClassroomImg from './assets/images/turkish_classroom_board_1796969888012.jpg';
import { CurriculumView } from './components/CurriculumView';
import { GamesHub } from './components/GamesHub';
import { SmartboardToolsView } from './components/SmartboardToolsView';
import { WhiteboardCanvas } from './components/WhiteboardCanvas';
import { CURRICULUM_THEMES } from './data/curriculumData';
import { BoardFontScale, TeamState } from './types/curriculum';
import { downloadStandaloneHtml } from './utils/exportHtml';
import { soundFX } from './utils/sound';

type NavTab = 'overview' | 'curriculum' | 'games' | 'tools';

const DEFAULT_TEAMS: [TeamState, TeamState] = [
  { id: 'A', name: 'A Takımı', score: 0 },
  { id: 'B', name: 'B Takımı', score: 0 },
];

export default function App() {
  const [activeNav, setActiveNav] = useState<NavTab>('overview');
  const [selectedThemeIdx, setSelectedThemeIdx] = useState<number>(0);
  const [penActive, setPenActive] = useState<boolean>(false);
  const [heroImgFailed, setHeroImgFailed] = useState<boolean>(false);

  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem('turkce6_dark') === 'true';
    } catch {
      return false;
    }
  });

  const [fontScale, setFontScale] = useState<BoardFontScale>(() => {
    try {
      const saved = localStorage.getItem('turkce6_font_scale');
      if (saved === 'normal' || saved === 'large' || saved === 'board') return saved;
    } catch {
      // ignore
    }
    return 'normal';
  });

  const [isMuted, setIsMuted] = useState<boolean>(() => {
    try {
      return localStorage.getItem('turkce6_muted') === 'true';
    } catch {
      return false;
    }
  });

  const [teams, setTeams] = useState<[TeamState, TeamState]>(() => {
    try {
      const raw = localStorage.getItem('turkce6_teams');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length === 2) {
          return parsed as [TeamState, TeamState];
        }
      }
    } catch {
      // ignore
    }
    return DEFAULT_TEAMS;
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      localStorage.setItem('turkce6_dark', String(isDark));
    } catch {
      // ignore
    }
  }, [isDark]);

  useEffect(() => {
    try {
      localStorage.setItem('turkce6_font_scale', fontScale);
    } catch {
      // ignore
    }
  }, [fontScale]);

  useEffect(() => {
    soundFX.muted = isMuted;
    try {
      localStorage.setItem('turkce6_muted', String(isMuted));
    } catch {
      // ignore
    }
  }, [isMuted]);

  useEffect(() => {
    try {
      localStorage.setItem('turkce6_teams', JSON.stringify(teams));
    } catch {
      // ignore
    }
  }, [teams]);

  const handleUpdateTeamScore = (id: 'A' | 'B', delta: number) => {
    setTeams((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, score: Math.max(0, t.score + delta) } : t
      ) as [TeamState, TeamState]
    );
  };

  const handleRenameTeam = (id: 'A' | 'B', name: string) => {
    setTeams((prev) =>
      prev.map((t) => (t.id === id ? { ...t, name } : t)) as [TeamState, TeamState]
    );
  };

  const handleResetScores = () => {
    setTeams((prev) => [
      { ...prev[0], score: 0 },
      { ...prev[1], score: 0 },
    ]);
  };

  const totalTopicsCount = CURRICULUM_THEMES.reduce((acc, t) => acc + t.topics.length, 0);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors">
      {/* Top Bar: 3-Zone Contract */}
      <header className="sticky top-0 z-30 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            onClick={() => setActiveNav('overview')}
            className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-slate-50 whitespace-nowrap shrink-0 text-left"
          >
            Türkçe 6
          </button>

          {/* Zone 2: Clean Single-Line Text Navigation */}
          <nav
            aria-label="Ana gezinme"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600 dark:text-slate-300"
          >
            {(
              [
                { id: 'overview', label: 'Genel Bakış' },
                { id: 'curriculum', label: 'Müfredat' },
                { id: 'games', label: 'Oyunlar' },
                { id: 'tools', label: 'Tahta Araçları' },
              ] as { id: NavTab; label: string }[]
            ).map((link) => {
              const active = activeNav === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => setActiveNav(link.id)}
                  className={`py-1.5 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'border-blue-600 text-slate-950 dark:border-sky-400 dark:text-white font-semibold'
                      : 'border-transparent hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setPenActive((p) => !p)}
              className={`min-h-[42px] px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors ${
                penActive
                  ? 'bg-red-600 hover:bg-red-700 text-white'
                  : 'bg-blue-600 hover:bg-blue-700 text-white'
              }`}
            >
              <PenTool className="w-4 h-4" />
              <span>{penActive ? 'Kalemi Kapat' : 'Tahta Kalemi'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Row + Workspace Smartboard Utility Bar */}
      <div className="border-b border-slate-200 dark:border-slate-800 bg-slate-100/70 dark:bg-slate-900/60">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3">
          {/* Mobile quick tabs */}
          <div className="flex md:hidden items-center gap-1 overflow-x-auto">
            {(
              [
                { id: 'overview', label: 'Genel Bakış' },
                { id: 'curriculum', label: 'Müfredat' },
                { id: 'games', label: 'Oyunlar' },
                { id: 'tools', label: 'Araçlar' },
              ] as { id: NavTab; label: string }[]
            ).map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => setActiveNav(link.id)}
                className={`min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 ${
                  activeNav === link.id
                    ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Live Classroom Score Summary */}
          <div className="flex items-center gap-4 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300">
            <button
              type="button"
              onClick={() => setActiveNav('tools')}
              className="hover:underline flex items-center gap-2 whitespace-nowrap shrink-0"
              title="Takım puanlarını düzenle"
            >
              <span>{teams[0].name}:</span>
              <strong className="font-mono-nums text-blue-700 dark:text-sky-400">
                {teams[0].score}
              </strong>
            </button>
            <span aria-hidden="true" className="text-slate-400">
              /
            </span>
            <button
              type="button"
              onClick={() => setActiveNav('tools')}
              className="hover:underline flex items-center gap-2 whitespace-nowrap shrink-0"
              title="Takım puanlarını düzenle"
            >
              <span>{teams[1].name}:</span>
              <strong className="font-mono-nums text-emerald-700 dark:text-emerald-400">
                {teams[1].score}
              </strong>
            </button>
          </div>

          {/* Quick Smartboard Controls */}
          <div className="flex items-center gap-2 ml-auto">
            <button
              type="button"
              onClick={() =>
                setFontScale((s) =>
                  s === 'normal' ? 'large' : s === 'large' ? 'board' : 'normal'
                )
              }
              className="min-h-[38px] px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-1.5 whitespace-nowrap shrink-0"
              title="Yazı boyutunu değiştir"
            >
              <Type className="w-3.5 h-3.5" />
              <span>
                Yazı:{' '}
                {fontScale === 'normal'
                  ? 'Standart'
                  : fontScale === 'large'
                  ? 'Büyük'
                  : 'Dev'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setIsMuted((m) => !m)}
              className="min-h-[38px] px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-1.5 whitespace-nowrap shrink-0"
              aria-label={isMuted ? 'Sesi aç' : 'Sesi kapat'}
            >
              {isMuted ? (
                <VolumeX className="w-3.5 h-3.5 text-red-500" />
              ) : (
                <Volume2 className="w-3.5 h-3.5 text-blue-600 dark:text-sky-400" />
              )}
              <span className="hidden sm:inline">{isMuted ? 'Sessiz' : 'Sesli'}</span>
            </button>

            <button
              type="button"
              onClick={() => setIsDark((d) => !d)}
              className="min-h-[38px] px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-1.5 whitespace-nowrap shrink-0"
              aria-label={isDark ? 'Aydınlık tahta moduna geç' : 'Kara tahta moduna geç'}
            >
              {isDark ? (
                <Sun className="w-3.5 h-3.5 text-amber-400" />
              ) : (
                <Moon className="w-3.5 h-3.5 text-slate-700" />
              )}
              <span>{isDark ? 'Aydınlık' : 'Kara Tahta'}</span>
            </button>

            <button
              type="button"
              onClick={() => downloadStandaloneHtml('turkce-6-akilli-tahta.html')}
              className="min-h-[38px] px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-blue-700 dark:text-sky-400 hover:bg-blue-50 dark:hover:bg-sky-950/40 flex items-center gap-1.5 whitespace-nowrap shrink-0"
              title="Tek dosya HTML olarak indir"
            >
              <Download className="w-3.5 h-3.5" />
              <span>HTML İndir</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1">
        {activeNav === 'overview' && (
          <section className="max-w-[1400px] mx-auto px-4 sm:px-6 py-8 space-y-8">
            {/* Hero 2-Column Split */}
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-center space-y-5">
                <div className="text-sm font-medium text-slate-500 dark:text-slate-400">
                  6. Sınıf Türkçe Öğretmen Rehberi · Akıllı Tahta Uyumlu
                </div>
                <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-slate-900 dark:text-slate-50 leading-[1.12]">
                  Tüm 6. Sınıf Türkçe Müfredatı Tek Tahtada
                </h1>
                <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
                  Sözcükte anlamdan yazım kurallarına kadar 8 temanın tamamı; okuma metinleri, adım adım çözümlü örnekler, sınıf içi tahta kalemi, zamanlayıcı ve 4 etkileşimli oyunla ders anlatımına hazır.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => setActiveNav('curriculum')}
                    className="min-h-[52px] px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
                  >
                    <BookOpen className="w-5 h-5" />
                    <span>Müfredatı Aç</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveNav('games')}
                    className="min-h-[52px] px-6 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 font-semibold hover:bg-slate-100 dark:hover:bg-slate-700 flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
                  >
                    <Gamepad2 className="w-5 h-5" />
                    <span>Sınıf Oyunları</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveNav('tools')}
                    className="min-h-[52px] px-5 py-3 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-medium hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
                  >
                    <Wrench className="w-4 h-4" />
                    <span>Tahta Araçları</span>
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 bg-slate-100 dark:bg-slate-950 min-h-[260px]">
                {!heroImgFailed ? (
                  <img
                    src={heroClassroomImg}
                    alt="Türkçe dersi çalışma masası ve kitap"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-10 text-slate-500">
                    <BookOpen className="w-12 h-12 mb-2 text-blue-600" />
                    <span className="font-display text-lg">Türkçe 6. Sınıf</span>
                  </div>
                )}
              </div>
            </div>

            {/* 4-Column Summary Strip */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'Müfredat Teması', value: '8 Tema', sub: 'MEB Programına Uygun' },
                { label: 'Dil ve Anlam Konusu', value: `${totalTopicsCount} Konu`, sub: 'Kural ve Örnek Çözümlü' },
                { label: 'Okuma ve Etkinlik', value: '8 Metin', sub: 'Sözlükçe ve Sorular' },
                { label: 'Sınıf İçi Oyunlar', value: '4 Oyun', sub: '2 Takım Puanlı Yarışma' },
              ].map((stat, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-1"
                >
                  <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {stat.label}
                  </div>
                  <div className="text-2xl sm:text-3xl font-bold font-mono-nums text-slate-900 dark:text-slate-50">
                    {stat.value}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">{stat.sub}</div>
                </div>
              ))}
            </div>

            {/* All 8 Themes Grid */}
            <div className="space-y-4">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-50">
                    Müfredat Temaları
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Ders anlatımını açmak için doğrudan temaya dokunun.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveNav('curriculum')}
                  className="text-sm font-semibold text-blue-600 dark:text-sky-400 hover:underline whitespace-nowrap shrink-0"
                >
                  Tümünü İncele
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {CURRICULUM_THEMES.map((t, idx) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => {
                      setSelectedThemeIdx(idx);
                      setActiveNav('curriculum');
                    }}
                    className="text-left rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 hover:border-blue-500 dark:hover:border-sky-500 transition-colors flex flex-col justify-between gap-4 min-h-[168px]"
                  >
                    <div className="space-y-2">
                      <div className="text-xs font-mono-nums font-semibold text-blue-600 dark:text-sky-400">
                        Tema {t.orderNumber}
                      </div>
                      <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100 leading-snug">
                        {t.title}
                      </h3>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                      {t.grammarFocus}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </section>
        )}

        {activeNav === 'curriculum' && (
          <CurriculumView
            fontScale={fontScale}
            teams={teams}
            onAwardTeam={handleUpdateTeamScore}
            selectedThemeIdx={selectedThemeIdx}
            onSelectThemeIdx={setSelectedThemeIdx}
          />
        )}

        {activeNav === 'games' && (
          <GamesHub teams={teams} onAwardTeam={handleUpdateTeamScore} />
        )}

        {activeNav === 'tools' && (
          <SmartboardToolsView
            teams={teams}
            onUpdateTeamScore={handleUpdateTeamScore}
            onRenameTeam={handleRenameTeam}
            onResetScores={handleResetScores}
            fontScale={fontScale}
            onChangeFontScale={setFontScale}
            isDark={isDark}
            onToggleDark={() => setIsDark((d) => !d)}
            isMuted={isMuted}
            onToggleMute={() => setIsMuted((m) => !m)}
          />
        )}
      </div>

      {/* Smartboard Drawing Overlay */}
      <WhiteboardCanvas
        active={penActive}
        onClose={() => setPenActive(false)}
        isDark={isDark}
      />
    </div>
  );
}
