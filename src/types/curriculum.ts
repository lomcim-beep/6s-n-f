export type BoardFontScale = 'normal' | 'large' | 'board';

export type AppSection = 'curriculum' | 'games' | 'tools';

export interface ExampleItem {
  sentence: string;
  highlight?: string;
  explanation: string;
}

export interface TopicSection {
  id: string;
  title: string;
  summary: string;
  keyPoints: string[];
  examples: ExampleItem[];
  teacherNote: string;
}

export interface VocabularyWord {
  word: string;
  meaning: string;
  example: string;
}

export interface ComprehensionQuestion {
  id: string;
  question: string;
  options?: string[];
  answer: string;
  explanation: string;
}

export interface ReadingPassage {
  title: string;
  author: string;
  genre: string;
  paragraphs: string[];
  vocabulary: VocabularyWord[];
  questions: ComprehensionQuestion[];
}

export interface QuickActivityQuestion {
  id: string;
  prompt: string;
  sentence?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ThemeUnit {
  id: string;
  orderNumber: string;
  title: string;
  subtitle: string;
  grammarFocus: string;
  outcomes: string[];
  topics: TopicSection[];
  reading: ReadingPassage;
  quickCheck: QuickActivityQuestion[];
}

export type GameId = 'ek-kok' | 'sozcuk-turu' | 'yazim-dedektifi' | 'anlam-carki';

export type GamePhase = 'TITLE_MENU' | 'PLAYING' | 'GAME_OVER';

export interface TeamState {
  id: 'A' | 'B';
  name: string;
  score: number;
}

export interface EkKokItem {
  id: string;
  word: string;
  root: string;
  suffixes: string[];
  rootType: 'İsim Kökü' | 'Fiil Kökü';
  structure: 'Basit' | 'Türemiş' | 'Birleşik';
  suffixQuestion: string;
  suffixOptions: string[];
  correctOptionIndex: number;
  explanation: string;
}

export interface SozcukTuruItem {
  id: string;
  before: string;
  target: string;
  after: string;
  category: 'İsim (Ad)' | 'Sıfat (Ön Ad)' | 'Zamir (Adıl)' | 'Edat / Bağlaç';
  explanation: string;
}

export interface YazimToken {
  text: string;
  isError?: boolean;
  correction?: string;
}

export interface YazimDedektifiItem {
  id: string;
  ruleTag: string;
  tokens: YazimToken[];
  hasError: boolean;
  explanation: string;
}

export interface AnlamCarkiItem {
  id: string;
  category: 'Söz Sanatları' | 'Sözcükte Anlam' | 'Deyim ve Atasözü' | 'Cümlede Anlam';
  question: string;
  quote?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}
