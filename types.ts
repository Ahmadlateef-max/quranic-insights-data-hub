export interface VocabularyWord {
  id: number;
  word: string; // Alfaz
  meaning: string; // Ma'ani
}

export interface VerseTranslation {
  verseRef: string; // e.g., 151-153
  arabic: string; // The Arabic text segment
  translation: string;
  tafseer?: string; // Optional context or tafseer provided in text
}

export interface SurahData {
  id: number; // Serial number in the custom table
  quranOrder: number; // Actual Quran order
  name: string;
  revelationType: 'Makki' | 'Madani';
  versesCount: number;
  rukuCount: number;
  juzNumber: number;
  virtues: string; // Fazail
  namingReason: string; // Waja Tasmia
  centralTheme: string; // Markazi Mauzo
  vocabulary: VocabularyWord[];
  translations: VerseTranslation[];
}

export enum ViewMode {
  DASHBOARD = 'DASHBOARD',
  DETAIL = 'DETAIL',
  SETTINGS = 'SETTINGS'
}

export interface AppSettings {
  fontSize: number; // Base font size scaling (1 to 3)
  themeMode: 'light' | 'sepia';
  showTranslation: boolean;
}