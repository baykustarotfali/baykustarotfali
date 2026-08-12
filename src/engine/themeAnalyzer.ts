import type { DrawnCard } from '../types/tarot';

const labels: Record<string, string> = {
  love: 'duygusal bağlar', healing: 'iyileşme', conflict: 'gerilim ve sınırlar', communication: 'iletişim',
  change: 'değişim', transformation: 'dönüşüm', growth: 'büyüme', stability: 'istikrar', money: 'maddi düzen',
  career: 'kariyer', decision: 'karar verme', intuition: 'sezgi', movement: 'hareket', ending: 'tamamlanma',
  newBeginning: 'yeni başlangıç', patience: 'sabır'
};

export function dominantThemes(cards: DrawnCard[]) {
  const counts = new Map<string, number>();
  cards.flatMap((c) => c.themes).forEach((t) => counts.set(t, (counts.get(t) ?? 0) + 1));
  return [...counts.entries()].sort((a,b) => b[1]-a[1]).slice(0, 3).map(([key, count]) => ({ key, count, label: labels[key] ?? key }));
}
