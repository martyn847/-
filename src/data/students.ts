export interface StudentStats {
  faceitLevel: number;
  elo: number;
  kd: number;
  adr: number;
  hsPercent: number;
  winRate: number;
  rating: number;
}

export interface StudentResult {
  id: number;
  name: string;
  avatar: string;
  duration: string;
  sessions: number;
  package: string;
  before: StudentStats;
  after: StudentStats;
  quote: string;
  highlight?: string;
}

export const students: StudentResult[] = [
  {
    id: 1,
    name: 'Sasha_CS',
    avatar: 'https://i.pravatar.cc/150?u=1',
    duration: '2 місяці',
    sessions: 12,
    package: 'Повне опанування',
    before: { faceitLevel: 4, elo: 1250, kd: 0.85, adr: 62, hsPercent: 38, winRate: 44, rating: 0.82 },
    after: { faceitLevel: 8, elo: 2050, kd: 1.18, adr: 84, hsPercent: 52, winRate: 58, rating: 1.15 },
    quote: 'Мартин пояснив макро-гру так, як я ніколи раніше не розумів. За два місяці я підняв 800 ело.',
    highlight: '+800 Elo',
  },
  {
    id: 2,
    name: 'KilleR_UA',
    avatar: 'https://i.pravatar.cc/150?u=2',
    duration: '3 місяці',
    sessions: 18,
    package: 'Повне опанування',
    before: { faceitLevel: 7, elo: 1780, kd: 1.02, adr: 76, hsPercent: 45, winRate: 50, rating: 1.01 },
    after: { faceitLevel: 10, elo: 2650, kd: 1.35, adr: 92, hsPercent: 56, winRate: 62, rating: 1.32 },
    quote: 'Нарешті апнув 10 лвл! Дякую за розбір демок і роботу над помилками.',
    highlight: 'Level 10!',
  },
  {
    id: 3,
    name: 'Anna_AWP',
    avatar: 'https://i.pravatar.cc/150?u=3',
    duration: '6 тижнів',
    sessions: 8,
    package: 'Сесія 1-на-1',
    before: { faceitLevel: 3, elo: 1050, kd: 0.72, adr: 55, hsPercent: 32, winRate: 40, rating: 0.71 },
    after: { faceitLevel: 6, elo: 1620, kd: 1.05, adr: 74, hsPercent: 48, winRate: 54, rating: 1.04 },
    quote: 'Дуже крутий підхід до навчання новачків. Все чітко, зрозуміло і без нервів.',
    highlight: '+570 Elo',
  },
  {
    id: 4,
    name: 'Ghost_Rider',
    avatar: 'https://i.pravatar.cc/150?u=5',
    duration: '2.5 місяці',
    sessions: 15,
    package: 'Повне опанування',
    before: { faceitLevel: 5, elo: 1420, kd: 0.92, adr: 68, hsPercent: 41, winRate: 47, rating: 0.91 },
    after: { faceitLevel: 9, elo: 2380, kd: 1.28, adr: 88, hsPercent: 54, winRate: 60, rating: 1.25 },
    quote: 'Покращив розуміння позиціонування. Раніше просто бігав і стріляв, тепер думаю.',
    highlight: '+960 Elo',
  },
  {
    id: 5,
    name: 'Elena_Pro',
    avatar: 'https://i.pravatar.cc/150?u=6',
    duration: '2 місяці',
    sessions: 10,
    package: 'Сесія 1-на-1',
    before: { faceitLevel: 2, elo: 870, kd: 0.65, adr: 50, hsPercent: 28, winRate: 38, rating: 0.64 },
    after: { faceitLevel: 6, elo: 1580, kd: 1.08, adr: 76, hsPercent: 46, winRate: 55, rating: 1.06 },
    quote: 'Не думала що тренер може так сильно вплинути на гру. Це було вау!',
    highlight: '+710 Elo',
  },
  {
    id: 6,
    name: 'V1per_Snipe',
    avatar: 'https://i.pravatar.cc/150?u=7',
    duration: '4 місяці',
    sessions: 22,
    package: 'Повне опанування',
    before: { faceitLevel: 6, elo: 1580, kd: 0.98, adr: 72, hsPercent: 43, winRate: 48, rating: 0.96 },
    after: { faceitLevel: 10, elo: 2820, kd: 1.42, adr: 96, hsPercent: 58, winRate: 64, rating: 1.38 },
    quote: 'Від 6 до 10 лвл за 4 місяці. Структурований підхід реально працює.',
    highlight: 'Level 10!',
  },
];
