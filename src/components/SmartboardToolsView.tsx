import React, { useEffect, useState } from 'react';
import {
  Download,
  FileCode2,
  Maximize2,
  Minimize2,
  Minus,
  Moon,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Shuffle,
  Sun,
  Timer,
  Trophy,
  Type,
  Users,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { BoardFontScale, TeamState } from '../types/curriculum';
import { downloadStandaloneHtml } from '../utils/exportHtml';
import { soundFX } from '../utils/sound';

interface SmartboardToolsViewProps {
  teams: [TeamState, TeamState];
  onUpdateTeamScore: (id: 'A' | 'B', delta: number) => void;
  onRenameTeam: (id: 'A' | 'B', name: string) => void;
  onResetScores: () => void;
  fontScale: BoardFontScale;
  onChangeFontScale: (scale: BoardFontScale) => void;
  isDark: boolean;
  onToggleDark: () => void;
  isMuted: boolean;
  onToggleMute: () => void;
}

export const SmartboardToolsView: React.FC<SmartboardToolsViewProps> = ({
  teams,
  onUpdateTeamScore,
  onRenameTeam,
  onResetScores,
  fontScale,
  onChangeFontScale,
  isDark,
  onToggleDark,
  isMuted,
  onToggleMute,
}) => {
  // Classroom Countdown Timer
  const [totalSeconds, setTotalSeconds] = useState<number>(60);
  const [remaining, setRemaining] = useState<number>(60);
  const [running, setRunning] = useState<boolean>(false);

  // Random Student Picker
  const [classSize, setClassSize] = useState<number>(30);
  const [pickedNumbers, setPickedNumbers] = useState<number[]>([]);
  const [currentPick, setCurrentPick] = useState<number | null>(null);
  const [customNamesText, setCustomNamesText] = useState<string>('');
  const [pickerMode, setPickerMode] = useState<'numbers' | 'names'>('numbers');
  const [pickedNames, setPickedNames] = useState<string[]>([]);
  const [currentNamePick, setCurrentNamePick] = useState<string | null>(null);

  // Fullscreen status
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  useEffect(() => {
    if (!running) return;
    const interval = window.setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          setRunning(false);
          soundFX.playBell();
          return 0;
        }
        if (prev <= 6) {
          soundFX.playTick();
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [running]);

  const setPresetTime = (secs: number) => {
    setRunning(false);
    setTotalSeconds(secs);
    setRemaining(secs);
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const handlePickStudent = () => {
    if (pickerMode === 'numbers') {
      const all = Array.from({ length: classSize }, (_, i) => i + 1);
      const available = all.filter((n) => !pickedNumbers.includes(n));
      const pool = available.length > 0 ? available : all;
      const chosen = pool[Math.floor(Math.random() * pool.length)];
      setCurrentPick(chosen);
      setPickedNumbers(available.length > 0 ? [...pickedNumbers, chosen] : [chosen]);
      soundFX.playCorrect();
    } else {
      const names = customNamesText
        .split(/[\n,;]+/)
        .map((s) => s.trim())
        .filter(Boolean);
      if (names.length === 0) return;
      const available = names.filter((n) => !pickedNames.includes(n));
      const pool = available.length > 0 ? available : names;
      const chosen = pool[Math.floor(Math.random() * pool.length)];
      setCurrentNamePick(chosen);
      setPickedNames(available.length > 0 ? [...pickedNames, chosen] : [chosen]);
      soundFX.playCorrect();
    }
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  };

  const progressRatio = totalSeconds > 0 ? (remaining / totalSeconds) * 100 : 0;

  return (
    <section className="max-w-6xl mx-auto px-6 py-8 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-6">
        <div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
            Sınıf Yönetimi · Akıllı Tahta Yardımcıları
          </p>
          <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-900 dark:text-slate-50 mt-1">
            Öğretmen Tahta Araçları
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onToggleDark}
            className="min-h-[44px] px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-medium text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors"
          >
            {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
            <span>{isDark ? 'Aydınlık Tahta' : 'Kara Tahta Modu'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleMute}
            className="min-h-[44px] px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-medium text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors"
          >
            {isMuted ? <VolumeX className="w-4 h-4 text-red-500" /> : <Volume2 className="w-4 h-4 text-blue-600 dark:text-sky-400" />}
            <span>{isMuted ? 'Ses Kapalı' : 'Ses Açık'}</span>
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            className="min-h-[44px] px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            <span>{isFullscreen ? 'Tam Ekrandan Çık' : 'Tam Ekran Tahta'}</span>
          </button>
        </div>
      </div>

      {/* Font Scale Control */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <Type className="w-5 h-5 text-blue-600 dark:text-sky-400 mt-1 shrink-0" />
          <div>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
              Tahta Yazı Boyutu
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Arka sıralardan rahat okunabilmesi için ders anlatım ve soru yazı boyutunu ayarlayın.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg shrink-0">
          {([
            { id: 'normal', label: 'Standart' },
            { id: 'large', label: 'Büyük' },
            { id: 'board', label: 'Tahta Dev' },
          ] as { id: BoardFontScale; label: string }[]).map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => onChangeFontScale(opt.id)}
              className={`min-h-[44px] px-4 py-2 rounded-md text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                fontScale === opt.id
                  ? 'bg-white dark:bg-slate-950 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        {/* Team Scoreboard */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-col justify-between gap-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Trophy className="w-5 h-5 text-amber-500" />
              <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
                Sınıf Takım Puan Tablosu
              </h2>
            </div>
            <button
              type="button"
              onClick={onResetScores}
              className="min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Puanları Sıfırla</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {teams.map((team, idx) => (
              <div
                key={team.id}
                className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-4 space-y-4"
              >
                <div className="space-y-1">
                  <label
                    htmlFor={`team-name-${team.id}`}
                    className="text-xs font-medium text-slate-500 dark:text-slate-400 block"
                  >
                    {idx === 0 ? '1. Grup Adı' : '2. Grup Adı'}
                  </label>
                  <input
                    id={`team-name-${team.id}`}
                    type="text"
                    value={team.name}
                    onChange={(e) => onRenameTeam(team.id, e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-semibold text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>

                <div className="text-4xl font-bold font-mono-nums text-slate-900 dark:text-slate-50">
                  {team.score}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onUpdateTeamScore(team.id, -5)}
                    className="min-h-[44px] flex-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center gap-1"
                  >
                    <Minus className="w-4 h-4" />
                    <span>5</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onUpdateTeamScore(team.id, 10);
                      soundFX.playCorrect();
                    }}
                    className={`min-h-[44px] flex-1 rounded-lg text-sm font-semibold text-white flex items-center justify-center gap-1 transition-colors ${
                      idx === 0
                        ? 'bg-blue-600 hover:bg-blue-700'
                        : 'bg-emerald-600 hover:bg-emerald-700'
                    }`}
                  >
                    <Plus className="w-4 h-4" />
                    <span>10</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Classroom Countdown Timer */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-col justify-between gap-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Timer className="w-5 h-5 text-blue-600 dark:text-sky-400" />
              <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
                Etkinlik Zamanlayıcısı
              </h2>
            </div>
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {remaining === 0 ? 'Süre Doldu' : running ? 'Çalışıyor' : 'Hazır'}
            </span>
          </div>

          <div className="space-y-3">
            <div className="text-6xl font-bold font-mono-nums tracking-tight text-slate-900 dark:text-slate-50 text-center py-2">
              {formatTime(remaining)}
            </div>
            <div className="w-full h-2.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
              <div
                className={`h-full transition-all duration-300 ${
                  remaining <= 10 ? 'bg-red-600' : 'bg-blue-600 dark:bg-sky-400'
                }`}
                style={{ width: `${progressRatio}%` }}
              />
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-center gap-2">
              {[
                { secs: 30, label: '30 sn' },
                { secs: 60, label: '1 dk' },
                { secs: 120, label: '2 dk' },
                { secs: 180, label: '3 dk' },
                { secs: 300, label: '5 dk' },
              ].map((p) => (
                <button
                  key={p.secs}
                  type="button"
                  onClick={() => setPresetTime(p.secs)}
                  className={`min-h-[40px] px-3.5 py-1.5 rounded-lg text-sm font-medium border transition-colors whitespace-nowrap shrink-0 ${
                    totalSeconds === p.secs
                      ? 'border-blue-600 bg-blue-50 text-blue-700 dark:bg-sky-950/50 dark:text-sky-300 dark:border-sky-500'
                      : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  if (remaining === 0) setRemaining(totalSeconds);
                  setRunning((r) => !r);
                }}
                className="min-h-[48px] flex-1 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                {running ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                <span>{running ? 'Duraklat' : 'Başlat'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setRunning(false);
                  setRemaining(totalSeconds);
                }}
                className="min-h-[48px] px-5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 font-medium hover:bg-slate-100 dark:hover:bg-slate-700 flex items-center justify-center gap-2"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Sıfırla</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Random Student Picker */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <Users className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <div>
              <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
                Rastgele Öğrenci Seçici (Tahta Kurası)
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Tahtaya kalkacak veya soruyu yanıtlayacak öğrenciyi adil biçimde seçin.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg self-start">
            <button
              type="button"
              onClick={() => setPickerMode('numbers')}
              className={`min-h-[40px] px-3.5 py-1.5 rounded-md text-sm font-medium whitespace-nowrap shrink-0 ${
                pickerMode === 'numbers'
                  ? 'bg-white dark:bg-slate-950 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              Okul Numarası
            </button>
            <button
              type="button"
              onClick={() => setPickerMode('names')}
              className={`min-h-[40px] px-3.5 py-1.5 rounded-md text-sm font-medium whitespace-nowrap shrink-0 ${
                pickerMode === 'names'
                  ? 'bg-white dark:bg-slate-950 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              İsim Listesi
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <div className="space-y-4">
            {pickerMode === 'numbers' ? (
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm font-medium text-slate-700 dark:text-slate-300">
                  <label htmlFor="class-size-range">Sınıf Mevcudu</label>
                  <span className="font-mono-nums font-semibold text-blue-600 dark:text-sky-400">
                    {classSize} Öğrenci
                  </span>
                </div>
                <input
                  id="class-size-range"
                  type="range"
                  min={5}
                  max={45}
                  value={classSize}
                  onChange={(e) => {
                    setClassSize(Number(e.target.value));
                    setPickedNumbers([]);
                  }}
                  className="w-full accent-blue-600"
                />
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Seçilenler listesi tamamlanana kadar aynı numara tekrar çıkmaz ({pickedNumbers.length}/{classSize}).
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                <label
                  htmlFor="student-names-input"
                  className="text-sm font-medium text-slate-700 dark:text-slate-300 block"
                >
                  Öğrenci İsimleri (virgül veya alt alta yazın)
                </label>
                <textarea
                  id="student-names-input"
                  rows={3}
                  value={customNamesText}
                  onChange={(e) => setCustomNamesText(e.target.value)}
                  placeholder="Örnek: Zeynep, Kerem, Elif, Yusuf, Defne"
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>
            )}

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handlePickStudent}
                className="min-h-[48px] px-5 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
              >
                <Shuffle className="w-4 h-4" />
                <span>Öğrenci Seç</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setPickedNumbers([]);
                  setPickedNames([]);
                  setCurrentPick(null);
                  setCurrentNamePick(null);
                }}
                className="min-h-[48px] px-4 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
              >
                Kurayı Sıfırla
              </button>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-6 flex flex-col items-center justify-center min-h-[160px] text-center">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Seçilen Öğrenci
            </span>
            {pickerMode === 'numbers' ? (
              <div className="text-5xl font-bold font-mono-nums text-slate-900 dark:text-slate-50 mt-2">
                {currentPick !== null ? `${currentPick} Numara` : '—'}
              </div>
            ) : (
              <div className="text-3xl font-bold text-slate-900 dark:text-slate-50 mt-2">
                {currentNamePick ?? 'İsim Bekleniyor'}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* GitHub Pages & Standalone HTML Export */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <FileCode2 className="w-5 h-5 text-blue-600 dark:text-sky-400 mt-1 shrink-0" />
            <div className="space-y-1">
              <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
                GitHub Pages ve Tek Dosya HTML İndirme
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
                Uygulamayı tüm müfredat, oyunlar ve görseller içinde gömülü tek bir HTML dosyası olarak bilgisayarınıza indirebilirsiniz. GitHub’da yayınlamak için indirilen dosyayı doğrudan depo ana dizinine <code className="font-mono-nums font-semibold">index.html</code> adıyla yükleyip GitHub Pages’i açmanız yeterlidir.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => downloadStandaloneHtml('index.html')}
              className="min-h-[48px] px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="w-4 h-4" />
              <span>GitHub için İndir (index.html)</span>
            </button>
            <button
              type="button"
              onClick={() => downloadStandaloneHtml('turkce-6-akilli-tahta.html')}
              className="min-h-[48px] px-5 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-700 text-sm font-semibold flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="w-4 h-4" />
              <span>Çevrimdışı HTML İndir</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
