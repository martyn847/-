import {
  PlayCircle,
  Mic,
  Target,
  Crosshair,
  Brain,
  BarChart3,
  Map,
  Swords,
  Eye,
  HeartPulse,
  MessageSquare,
  Shield,
  Flame,
  TrendingUp,
  type LucideIcon,
} from 'lucide-react';

export interface MainFeature {
  id: string;
  icon: LucideIcon;
  title: string;
  subtitle: string;
  color: string;
  description: string;
  details: string[];
  stats: { label: string; value: string };
}

export interface AdditionalSkill {
  icon: LucideIcon;
  title: string;
  desc: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  desc: string;
  icon: LucideIcon;
}

export const mainFeatures: MainFeature[] = [
  {
    id: 'demo',
    icon: PlayCircle,
    title: 'РОЗБІР ДЕМО',
    subtitle: 'Детальний аналіз повторів',
    color: 'from-red-500/20 to-cs-orange/10',
    description:
      'Кожен раунд - це урок. Я аналізую кожну вашу демку покадрово: позиціонування, тайминги, рішення, помилки. Отримуєте повний PDF-звіт з конкретними завданнями для покращення.',
    details: [
      'Покадровий аналіз ключових раундів',
      'Виявлення повторюваних помилок та шкідливих звичок',
      'Оцінка прийняття рішень в кожній ситуації',
      'PDF-звіт з конкретними висновками та планом дій',
      'Порівняння з про-гравцями на аналогічних позиціях',
      'Аналіз економіки та менеджменту раундів',
    ],
    stats: { label: 'Демо проаналізовано', value: '2,500+' },
  },
  {
    id: 'live',
    icon: Mic,
    title: 'LIVE ТРЕНУВАННЯ',
    subtitle: "Зворотний зв'язок в реальному часі",
    color: 'from-green-500/20 to-cs-orange/10',
    description:
      "Підключаюсь до вашого Discord під час гри та даю миттєвий фідбек. Коригую позиціонування, кали, тактичні рішення прямо під час матчу - ефект відчутний одразу.",
    details: [
      '60-хвилинні персональні live сесії',
      'Миттєве виправлення помилок під час матчу',
      'Робота над комунікацією та калами',
      'Адаптація стратегії під конкретного суперника',
      'Запис сесії для подальшого перегляду',
      'Домашнє завдання після кожної сесії',
    ],
    stats: { label: 'Live сесій проведено', value: '1,800+' },
  },
  {
    id: 'strategy',
    icon: Target,
    title: 'КОМАНДНА СТРАТЕГІЯ',
    subtitle: 'Тактичні схеми та координація',
    color: 'from-blue-500/20 to-cs-orange/10',
    description:
      'Для команд, які хочуть грати як одне ціле. Розробляю тактичні схеми, розподіляю ролі, вчу координації гранат та синхронних виходів на точки.',
    details: [
      'Розробка тактичних схем для кожної карти',
      'Розподіл ролей та відповідальностей',
      'Координація гранат та флешок',
      'Стратегії для еко/форс-баїв/фулл-баїв',
      'Аналіз опонентів та контр-стратегії',
      'Тренування синхронних виходів',
    ],
    stats: { label: 'Команд навчено', value: '120+' },
  },
  {
    id: 'aim',
    icon: Crosshair,
    title: 'ТРЕНУВАННЯ СТРІЛЬБИ',
    subtitle: "Механіка та м'язова пам'ять",
    color: 'from-purple-500/20 to-cs-orange/10',
    description:
      'Індивідуальна програма тренування стрільби під ваш рівень. Від базового спрей-контролю до advanced flicking та tracking - все з вимірюваними метриками прогресу.',
    details: [
      'Персоналізована програма тренувань Aim Lab / Kovaaks',
      'Робота над spray control для всіх типів зброї',
      'Тренування flick shots та tracking',
      'Оптимізація сенситивності та налаштувань',
      'Щотижневі челенджі для відстеження прогресу',
      'Warmup рутина перед матчами',
    ],
    stats: { label: 'Учнів покращили aim', value: '450+' },
  },
];

export const additionalSkills: AdditionalSkill[] = [
  {
    icon: Brain,
    title: 'Ігровий IQ',
    desc: 'Розвиток розуміння гри, читання раундів та прийняття рішень під тиском.',
  },
  {
    icon: Map,
    title: 'Знання карт',
    desc: 'Вивчення всіх позицій, тайтових кутів, буст-спотів та ротацій на кожній карті.',
  },
  {
    icon: Swords,
    title: 'Дуелі 1-на-1',
    desc: 'Техніка виграшу клатчів та дуелей: позиціонування, тайминги, джігл-піки.',
  },
  {
    icon: BarChart3,
    title: 'Аналіз статистики',
    desc: 'Відстеження прогресу через метрики: HLTV Rating, ADR, K/D, Impact Rating.',
  },
  {
    icon: Shield,
    title: 'Ментальна стійкість',
    desc: 'Робота з тілтом, стресом та підтримка фокусу протягом всього матчу.',
  },
  {
    icon: Eye,
    title: 'Crosshair Placement',
    desc: 'Тренування правильного розміщення прицілу для миттєвих хедшотів.',
  },
  {
    icon: HeartPulse,
    title: 'Антитілт програма',
    desc: 'Психологічні техніки для збереження холодної голови у важких матчах.',
  },
  {
    icon: MessageSquare,
    title: 'Комунікація',
    desc: 'Ефективні кали, mid-round communication та лідерство в команді.',
  },
];

export const processSteps: ProcessStep[] = [
  {
    step: '01',
    title: 'Аналіз рівня',
    desc: 'Оцінюю ваш поточний рівень через демо та статистику. Визначаю сильні та слабкі сторони.',
    icon: BarChart3,
  },
  {
    step: '02',
    title: 'Персональний план',
    desc: 'Створюю індивідуальну програму тренувань з чіткими цілями та дедлайнами.',
    icon: Target,
  },
  {
    step: '03',
    title: 'Тренування',
    desc: "Проводжу live сесії та розбори демо. Постійний зворотний зв'язок та корекція.",
    icon: Flame,
  },
  {
    step: '04',
    title: 'Результат',
    desc: 'Відстежуємо прогрес через метрики. Коригуємо план для максимального росту.',
    icon: TrendingUp,
  },
];
