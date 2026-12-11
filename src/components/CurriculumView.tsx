import React, { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  HelpCircle,
  Lightbulb,
  Presentation,
  X,
  XCircle,
} from 'lucide-react';
import literatureQuillImg from '../assets/images/literature_quill_art_1796969889334.jpg';
import { CURRICULUM_THEMES } from '../data/curriculumData';
import { BoardFontScale, TeamState } from '../types/curriculum';
import { soundFX } from '../utils/sound';

interface CurriculumViewProps {
  fontScale: BoardFontScale;
  teams: [TeamState, TeamState];
  onAwardTeam: (teamId: 'A' | 'B', points: number) => void;
  selectedThemeIdx: number;
  onSelectThemeIdx: (idx: number) => void;
}

type ThemeTab = 'topics' | 'reading' | 'practice';

export const CurriculumView: React.FC<CurriculumViewProps> = ({
  fontScale,
  teams,
  onAwardTeam,
  selectedThemeIdx,
  onSelectThemeIdx,
}) => {
  const [activeTab, setActiveTab] = useState<ThemeTab>('topics');
  const [selectedTopicIdx, setSelectedTopicIdx] = useState<number>(0);
  const [revealedExamples, setRevealedExamples] = useState<Record<string, boolean>>({});
  const [revealedQuestions, setRevealedQuestions] = useState<Record<string, boolean>>({});
  const [selectedVocabWord, setSelectedVocabWord] = useState<string | null>(null);
  const [quickAnswers, setQuickAnswers] = useState<Record<string, number>>({});
  const [awardedQuestions, setAwardedQuestions] = useState<Record<string, boolean>>({});
  const [presentationMode, setPresentationMode] = useState<boolean>(false);
  const [imgError, setImgError] = useState<boolean>(false);

  const theme = CURRICULUM_THEMES[selectedThemeIdx];
  const currentTopic = theme.topics[selectedTopicIdx] || theme.topics[0];

  const handleSelectTheme = (idx: number) => {
    onSelectThemeIdx(idx);
    setSelectedTopicIdx(0);
    setSelectedVocabWord(null);
  };

  const textScaleClasses = {
    normal: {
      body: 'text-base leading-relaxed',
      heading: 'text-2xl',
      slide: 'text-lg leading-relaxed',
      quote: 'text-lg',
    },
    large: {
      body: 'text-lg leading-relaxed',
      heading: 'text-3xl',
      slide: 'text-xl leading-relaxed',
      quote: 'text-xl',
    },
    board: {
      body: 'text-xl leading-relaxed',
      heading: 'text-4xl',
      slide: 'text-2xl leading-relaxed',
      quote: 'text-2xl',
    },
  }[fontScale];

  const toggleExample = (key: string) => {
    setRevealedExamples((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleQuestionAnswer = (qId: string) => {
    setRevealedQuestions((prev) => ({ ...prev, [qId]: !prev[qId] }));
  };

  const handleQuickCheckPick = (qId: string, optIdx: number, correctIdx: number) => {
    setQuickAnswers((prev) => ({ ...prev, [qId]: optIdx }));
    if (optIdx === correctIdx) {
      soundFX.playCorrect();
    } else {
      soundFX.playWrong();
    }
  };

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Zone: 8-Theme Curriculum Navigator */}
        <aside className="lg:col-span-4 xl:col-span-3 lg:sticky lg:top-20 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800">
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              6. Sınıf Türkçe Müfredatı
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              8 Tema · Tam Kazanım Paketi
            </p>
          </div>

          <nav aria-label="Temalar" className="divide-y divide-slate-100 dark:divide-slate-800/80">
            {CURRICULUM_THEMES.map((item, idx) => {
              const isSelected = idx === selectedThemeIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectTheme(idx)}
                  className={`w-full text-left px-5 py-3.5 min-h-[54px] transition-colors flex items-start gap-3 ${
                    isSelected
                      ? 'bg-blue-50/90 dark:bg-sky-950/50 text-blue-900 dark:text-sky-100'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                  }`}
                >
                  <span
                    className={`font-mono-nums text-xs font-semibold pt-1 shrink-0 ${
                      isSelected
                        ? 'text-blue-700 dark:text-sky-400'
                        : 'text-slate-400 dark:text-slate-500'
                    }`}
                  >
                    {item.orderNumber}.
                  </span>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold leading-snug">
                      {item.title}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                      {item.topics.length} Konu · Metin · Etkinlik
                    </div>
                  </div>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Right Zone: Main Smartboard Stage */}
        <main className="lg:col-span-8 xl:col-span-9 space-y-6">
          {/* Theme Header */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                  <span>Tema {theme.orderNumber}</span>
                  <span aria-hidden="true">·</span>
                  <span>{theme.grammarFocus}</span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
                  {theme.title}
                </h1>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
                  {theme.subtitle}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setPresentationMode(true)}
                className="min-h-[48px] px-4 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold flex items-center gap-2 whitespace-nowrap shrink-0 self-start transition-colors"
              >
                <Presentation className="w-4 h-4" />
                <span>Tahtaya Yansıt (Slayt)</span>
              </button>
            </div>

            {/* Outcomes Strip */}
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
              <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
                Ünite Kazanımları
              </h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-1.5 text-sm text-slate-700 dark:text-slate-300">
                {theme.outcomes.map((out, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 mt-0.5 shrink-0" />
                    <span>{out}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Section Segmented Navigation */}
            <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg w-fit">
              <button
                type="button"
                onClick={() => setActiveTab('topics')}
                className={`min-h-[44px] px-4 py-2 rounded-md text-sm font-semibold transition-colors whitespace-nowrap shrink-0 flex items-center gap-2 ${
                  activeTab === 'topics'
                    ? 'bg-white dark:bg-slate-950 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Presentation className="w-4 h-4" />
                <span>Konu Anlatımı</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('reading')}
                className={`min-h-[44px] px-4 py-2 rounded-md text-sm font-semibold transition-colors whitespace-nowrap shrink-0 flex items-center gap-2 ${
                  activeTab === 'reading'
                    ? 'bg-white dark:bg-slate-950 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <BookOpen className="w-4 h-4" />
                <span>Okuma Metni ve Sorular</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('practice')}
                className={`min-h-[44px] px-4 py-2 rounded-md text-sm font-semibold transition-colors whitespace-nowrap shrink-0 flex items-center gap-2 ${
                  activeTab === 'practice'
                    ? 'bg-white dark:bg-slate-950 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <HelpCircle className="w-4 h-4" />
                <span>Sınıf İçi Hızlı Alıştırma</span>
              </button>
            </div>
          </div>

          {/* TAB 1: Konu Anlatımı */}
          {activeTab === 'topics' && (
            <div className="space-y-6">
              {/* Sub-topic selector */}
              <div className="flex flex-wrap items-center gap-2">
                {theme.topics.map((t, idx) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setSelectedTopicIdx(idx)}
                    className={`min-h-[46px] px-4 py-2 rounded-lg text-sm font-semibold border transition-colors whitespace-nowrap shrink-0 ${
                      selectedTopicIdx === idx
                        ? 'border-blue-600 bg-blue-600 text-white'
                        : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`}
                  >
                    {idx + 1}. {t.title}
                  </button>
                ))}
              </div>

              {/* Active Concept Card */}
              <article className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-8">
                <div className="space-y-3">
                  <h2 className={`${textScaleClasses.heading} font-semibold text-slate-900 dark:text-slate-50`}>
                    {currentTopic.title}
                  </h2>
                  <p className={`${textScaleClasses.body} text-slate-700 dark:text-slate-300 max-w-4xl`}>
                    {currentTopic.summary}
                  </p>
                </div>

                {/* Key Rules */}
                <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                  <h3 className="text-sm font-semibold text-slate-500 dark:text-slate-400">
                    Temel Kurallar ve Kavramlar
                  </h3>
                  <ul className="space-y-3">
                    {currentTopic.keyPoints.map((kp, idx) => (
                      <li
                        key={idx}
                        className={`p-4 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 ${textScaleClasses.slide} text-slate-800 dark:text-slate-200 flex items-start gap-3`}
                      >
                        <span className="font-mono-nums text-sm font-bold text-blue-600 dark:text-sky-400 mt-0.5 shrink-0">
                          0{idx + 1}.
                        </span>
                        <span>{kp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Interactive Board Examples */}
                <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="text-sm font-semibold text-slate-500 dark:text-slate-400">
                      Tahta Örnekleri (Açıklamayı görmek için dokunun)
                    </h3>
                  </div>

                  <div className="space-y-3">
                    {currentTopic.examples.map((ex, idx) => {
                      const exKey = `${currentTopic.id}-ex-${idx}`;
                      const revealed = Boolean(revealedExamples[exKey]);
                      return (
                        <div
                          key={exKey}
                          className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-5 space-y-3"
                        >
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <p className={`${textScaleClasses.quote} font-medium text-slate-900 dark:text-slate-100`}>
                              “{ex.sentence}”
                            </p>
                            <button
                              type="button"
                              onClick={() => toggleExample(exKey)}
                              className="min-h-[44px] px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-medium text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-2 whitespace-nowrap shrink-0 self-start sm:self-center"
                            >
                              {revealed ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                              <span>{revealed ? 'Çözümü Gizle' : 'Çözümü Göster'}</span>
                            </button>
                          </div>

                          {revealed && (
                            <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-1 text-sm sm:text-base">
                              {ex.highlight && (
                                <div className="font-semibold text-blue-700 dark:text-sky-400">
                                  Odak: {ex.highlight}
                                </div>
                              )}
                              <p className="text-slate-700 dark:text-slate-300">{ex.explanation}</p>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Teacher Tip */}
                <div className="rounded-xl border border-amber-200 dark:border-amber-900/60 bg-amber-50/70 dark:bg-amber-950/30 p-5 flex items-start gap-3">
                  <Lightbulb className="w-5 h-5 text-amber-600 dark:text-amber-400 mt-0.5 shrink-0" />
                  <div className="space-y-1">
                    <div className="text-sm font-semibold text-amber-900 dark:text-amber-200">
                      Öğretmen İpucu
                    </div>
                    <p className="text-sm sm:text-base text-amber-900/90 dark:text-amber-100/90">
                      {currentTopic.teacherNote}
                    </p>
                  </div>
                </div>
              </article>
            </div>
          )}

          {/* TAB 2: Okuma Metni ve Sorular */}
          {activeTab === 'reading' && (
            <div className="space-y-6">
              <article className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
                  <div className="md:col-span-8 space-y-4">
                    <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {theme.reading.genre} · {theme.reading.author}
                    </div>
                    <h2 className={`${textScaleClasses.heading} font-semibold text-slate-900 dark:text-slate-50`}>
                      {theme.reading.title}
                    </h2>
                    <div className="space-y-4">
                      {theme.reading.paragraphs.map((p, idx) => (
                        <p key={idx} className={`${textScaleClasses.body} text-slate-700 dark:text-slate-300`}>
                          {p}
                        </p>
                      ))}
                    </div>
                  </div>

                  <div className="md:col-span-4 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-950 flex flex-col">
                    {!imgError ? (
                      <img
                        src={literatureQuillImg}
                        alt="Okuma metni illüstrasyonu"
                        referrerPolicy="no-referrer"
                        onError={() => setImgError(true)}
                        className="w-full h-56 md:h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full min-h-[180px] flex flex-col items-center justify-center p-6 text-center text-slate-500 dark:text-slate-400">
                        <BookOpen className="w-10 h-10 mb-2 text-blue-600 dark:text-sky-400" />
                        <span className="text-sm font-medium">{theme.reading.title}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Interactive Vocabulary */}
                <div className="pt-6 border-t border-slate-100 dark:border-slate-800 space-y-3">
                  <h3 className="text-sm font-semibold text-slate-500 dark:text-slate-400">
                    Metindeki Önemli Sözcükler (Anlamı görmek için sözcüğe dokunun)
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {theme.reading.vocabulary.map((v) => {
                      const active = selectedVocabWord === v.word;
                      return (
                        <button
                          key={v.word}
                          type="button"
                          onClick={() => setSelectedVocabWord(active ? null : v.word)}
                          className={`min-h-[44px] px-4 py-2 rounded-lg text-sm font-semibold border transition-colors whitespace-nowrap shrink-0 ${
                            active
                              ? 'border-blue-600 bg-blue-600 text-white'
                              : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                          }`}
                        >
                          {v.word}
                        </button>
                      );
                    })}
                  </div>

                  {selectedVocabWord && (
                    <div className="p-4 rounded-lg bg-blue-50/70 dark:bg-sky-950/40 border border-blue-200 dark:border-sky-800 space-y-1">
                      {theme.reading.vocabulary
                        .filter((v) => v.word === selectedVocabWord)
                        .map((v) => (
                          <div key={v.word}>
                            <div className="font-semibold text-blue-900 dark:text-sky-100">
                              {v.word}: <span className="font-normal">{v.meaning}</span>
                            </div>
                            <div className="text-sm text-blue-800/90 dark:text-sky-200/90 mt-1">
                              Örnek: “{v.example}”
                            </div>
                          </div>
                        ))}
                    </div>
                  )}
                </div>

                {/* Comprehension Questions */}
                <div className="pt-6 border-t border-slate-100 dark:border-slate-800 space-y-4">
                  <h3 className="text-sm font-semibold text-slate-500 dark:text-slate-400">
                    Metin Anlama ve Dil Bilgisi Soruları
                  </h3>
                  <div className="space-y-3">
                    {theme.reading.questions.map((q, idx) => {
                      const revealed = Boolean(revealedQuestions[q.id]);
                      return (
                        <div
                          key={q.id}
                          className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-5 space-y-3"
                        >
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <p className={`${textScaleClasses.body} font-medium text-slate-900 dark:text-slate-100`}>
                              <span className="font-mono-nums font-semibold text-blue-600 dark:text-sky-400 mr-2">
                                {idx + 1}.
                              </span>
                              {q.question}
                            </p>
                            <button
                              type="button"
                              onClick={() => toggleQuestionAnswer(q.id)}
                              className="min-h-[44px] px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-medium text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-2 whitespace-nowrap shrink-0 self-start sm:self-center"
                            >
                              {revealed ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                              <span>{revealed ? 'Cevabı Gizle' : 'Cevabı Göster'}</span>
                            </button>
                          </div>

                          {revealed && (
                            <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-1 text-sm sm:text-base">
                              <div className="font-semibold text-emerald-700 dark:text-emerald-400">
                                Yanıt: {q.answer}
                              </div>
                              <p className="text-slate-600 dark:text-slate-400">{q.explanation}</p>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </article>
            </div>
          )}

          {/* TAB 3: Sınıf İçi Hızlı Alıştırma */}
          {activeTab === 'practice' && (
            <div className="space-y-4">
              {theme.quickCheck.map((item, idx) => {
                const picked = quickAnswers[item.id];
                const answered = picked !== undefined;
                const isCorrect = picked === item.correctIndex;
                const alreadyAwarded = Boolean(awardedQuestions[item.id]);

                return (
                  <div
                    key={item.id}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <h3 className={`${textScaleClasses.body} font-semibold text-slate-900 dark:text-slate-100`}>
                        <span className="font-mono-nums text-blue-600 dark:text-sky-400 mr-2">
                          Soru {idx + 1}.
                        </span>
                        {item.prompt}
                      </h3>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {item.options.map((opt, optIdx) => {
                        const letter = ['A', 'B', 'C', 'D'][optIdx];
                        const selected = picked === optIdx;
                        const correctOpt = optIdx === item.correctIndex;

                        let btnStyle =
                          'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800';
                        if (answered) {
                          if (correctOpt) {
                            btnStyle =
                              'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-200';
                          } else if (selected) {
                            btnStyle =
                              'border-red-600 bg-red-50 dark:bg-red-950/50 text-red-900 dark:text-red-200';
                          }
                        }

                        return (
                          <button
                            key={optIdx}
                            type="button"
                            onClick={() => handleQuickCheckPick(item.id, optIdx, item.correctIndex)}
                            className={`min-h-[54px] px-4 py-3 rounded-xl border text-left font-medium transition-colors flex items-center gap-3 ${btnStyle}`}
                          >
                            <span className="font-mono-nums text-sm font-bold shrink-0">
                              {letter})
                            </span>
                            <span className={textScaleClasses.body}>{opt}</span>
                          </button>
                        );
                      })}
                    </div>

                    {answered && (
                      <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex items-start gap-2.5">
                          {isCorrect ? (
                            <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 mt-0.5 shrink-0" />
                          ) : (
                            <XCircle className="w-5 h-5 text-red-600 dark:text-red-400 mt-0.5 shrink-0" />
                          )}
                          <div>
                            <div
                              className={`text-sm font-semibold ${
                                isCorrect
                                  ? 'text-emerald-700 dark:text-emerald-400'
                                  : 'text-red-700 dark:text-red-400'
                              }`}
                            >
                              {isCorrect ? 'Doğru Yanıt' : 'Yanlış Yanıt'}
                            </div>
                            <p className="text-sm text-slate-600 dark:text-slate-300 mt-0.5">
                              {item.explanation}
                            </p>
                          </div>
                        </div>

                        {isCorrect && !alreadyAwarded && (
                          <div className="flex items-center gap-2 shrink-0">
                            {teams.map((t) => (
                              <button
                                key={t.id}
                                type="button"
                                onClick={() => {
                                  onAwardTeam(t.id, 10);
                                  setAwardedQuestions((prev) => ({ ...prev, [item.id]: true }));
                                }}
                                className="min-h-[42px] px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold whitespace-nowrap shrink-0"
                              >
                                +10 {t.name}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </main>
      </div>

      {/* Fullscreen Presentation Slide Overlay */}
      {presentationMode && (
        <div className="fixed inset-0 z-50 bg-white dark:bg-slate-950 flex flex-col justify-between p-6 sm:p-10 overflow-y-auto">
          <div className="flex items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
            <div className="text-sm font-medium text-slate-500 dark:text-slate-400">
              Tema {theme.orderNumber} · {theme.title}
            </div>
            <button
              type="button"
              onClick={() => setPresentationMode(false)}
              className="min-h-[46px] px-4 py-2 rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 font-semibold flex items-center gap-2 whitespace-nowrap shrink-0"
            >
              <X className="w-4 h-4" />
              <span>Sunumdan Çık</span>
            </button>
          </div>

          <div className="max-w-5xl mx-auto w-full py-8 space-y-8">
            <div className="space-y-3">
              <div className="text-sm font-semibold text-blue-600 dark:text-sky-400">
                Konu {selectedTopicIdx + 1} / {theme.topics.length}
              </div>
              <h2 className="text-3xl sm:text-5xl font-semibold text-slate-900 dark:text-slate-50">
                {currentTopic.title}
              </h2>
              <p className="text-xl sm:text-2xl text-slate-700 dark:text-slate-300 leading-relaxed">
                {currentTopic.summary}
              </p>
            </div>

            <ul className="space-y-4">
              {currentTopic.keyPoints.map((kp, i) => (
                <li
                  key={i}
                  className="p-5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xl sm:text-2xl text-slate-900 dark:text-slate-100 leading-relaxed flex items-start gap-4"
                >
                  <span className="font-mono-nums font-bold text-blue-600 dark:text-sky-400 shrink-0">
                    0{i + 1}.
                  </span>
                  <span>{kp}</span>
                </li>
              ))}
            </ul>

            {currentTopic.examples[0] && (
              <div className="p-6 rounded-xl bg-blue-50/80 dark:bg-sky-950/40 border border-blue-200 dark:border-sky-800 space-y-2">
                <div className="text-sm font-semibold text-blue-700 dark:text-sky-400">
                  Tahta Örneği
                </div>
                <div className="text-2xl sm:text-3xl font-medium text-slate-900 dark:text-slate-100">
                  “{currentTopic.examples[0].sentence}”
                </div>
                <div className="text-lg text-slate-700 dark:text-slate-300">
                  {currentTopic.examples[0].explanation}
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between gap-4 border-t border-slate-200 dark:border-slate-800 pt-4">
            <button
              type="button"
              onClick={() => setSelectedTopicIdx((i) => Math.max(0, i - 1))}
              disabled={selectedTopicIdx === 0}
              className="min-h-[48px] px-5 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold flex items-center gap-2 disabled:opacity-40 whitespace-nowrap shrink-0"
            >
              <ChevronLeft className="w-5 h-5" />
              <span>Önceki Konu</span>
            </button>

            <div className="text-sm font-mono-nums text-slate-500 dark:text-slate-400">
              {selectedTopicIdx + 1} / {theme.topics.length}
            </div>

            <button
              type="button"
              onClick={() =>
                setSelectedTopicIdx((i) => Math.min(theme.topics.length - 1, i + 1))
              }
              disabled={selectedTopicIdx === theme.topics.length - 1}
              className="min-h-[48px] px-5 py-2.5 rounded-lg bg-blue-600 text-white font-semibold flex items-center gap-2 disabled:opacity-40 whitespace-nowrap shrink-0"
            >
              <span>Sonraki Konu</span>
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
