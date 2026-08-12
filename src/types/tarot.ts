export type Topic = 'Aşk' | 'Kariyer' | 'Kendim' | 'Aile' | 'Genel';
export type ReadingPhase = 'major' | 'minor';

export interface UserProfile {
  name: string;
  relationship: string;
  age: number;
  work: string;
  zodiac: string;
  gender: string;
}

export interface TarotCardData {
  id: string;
  name: string;
  image: string;
  category: 'major' | 'minor';
  suit?: 'Kupalar' | 'Kılıçlar' | 'Değnekler' | 'Tılsımlar';
  number?: number | string;
  keywords: string[];
  themes: string[];
  core: string;
  challenge: string;
  advice: string;
}

export interface DrawnCard extends TarotCardData { order: number; }

export interface NarrativeReadingResult {
  paragraphs: string[];
  quote: string;
  source: 'groq' | 'local';
}

export interface MajorReadingRequest {
  phase: 'major';
  profile: UserProfile;
  topic: Topic;
  cards: DrawnCard[];
}

export interface MinorReadingRequest {
  phase: 'minor';
  profile: UserProfile;
  topic: Topic;
  question: string;
  cards: DrawnCard[];
  majorCards: DrawnCard[];
  majorReading: string[];
}

export type ReadingRequest = MajorReadingRequest | MinorReadingRequest;

export interface SavedReading {
  id: string;
  createdAt: number;
  profileName: string;
  topic: Topic;
  question: string;
  majorCards: DrawnCard[];
  minorCards: DrawnCard[];
  majorReading: NarrativeReadingResult;
  minorReading: NarrativeReadingResult;
}

export interface QuotaState {
  windowStart: number;
  used: number;
}
