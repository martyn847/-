import {
  PlayCircle,
  Mic,
  Target,
  Crosshair,
  Brain,
  BarChart3,
  Users,
  Shield,
  Flame,
  ChevronRight,
  Zap,
  TrendingUp,
  Clock,
  CheckCircle2,
  ArrowRight,
  Map,
  Swords,
  Eye,
  HeartPulse,
  MessageSquare,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';

const mainFeatures = [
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
    subtitle: 'Зворотний зв\'язок в реальному часі',
    color: 'from-green-500/20 to-cs-orange/10',
    description:
      'Підключаюсь до вашого Discord під час гри та даю миттєвий фідбек. Коригую позиціонування, кали, тактичні рішення прямо під час матчу - ефект відчутний одразу.',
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
    subtitle: 'Механіка та м\'язова пам\'ять',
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

const additionalSkills = [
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

const processSteps = [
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
    desc: 'Проводжу live сесії та розбори демо. Постійний зворотний зв\'язок та корекція.',
    icon: Flame,
  },
  {
    step: '04',
    title: 'Результат',
    desc: 'Відстежуємо прогрес через метрики. Коригуємо план для максимального росту.',
    icon: TrendingUp,
  },
];

export default function Features() {
  const [activeFeature, setActiveFeature] = useState('demo');
  const active = mainFeatures.find((f) => f.id === activeFeature)!;

  return (
    <div className="flex flex-col gap-24 relative z-10 w-full">
      {/* Hero */}
      <header className="relative pt-32 pb-16 lg:pt-44 lg:pb-24 px-4 flex flex-col items-center overflow-hidden w-full">
        <div
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(to bottom, rgba(11, 15, 18, 0.8), rgba(11, 15, 18, 1)), url('https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2670&auto=format&fit=crop')",
          }}
        ></div>
        <div className="absolute inset-0 z-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-cs-orange/30 via-transparent to-transparent pointer-events-none"></div>

        <div className="relative z-10 max-w-6xl mx-auto text-center w-full">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-sm bg-cs-orange/10 border border-cs-orange/30 text-cs-orange text-xs font-bold tracking-widest mb-6 backdrop-blur-sm uppercase">
            <Zap size={14} />
            ПОВНИЙ АРСЕНАЛ ТРЕНУВАНЬ
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold text-gradient-silver tracking-tight leading-[0.85] mb-6">
            МОЖЛИВОСТІ
          </h1>
          <p className="text-cs-text-gray text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Комплексний підхід до тренувань CS2. Від механіки стрільби до тактичного
            мислення - кожен аспект гри під контролем.
          </p>

          {/* Quick stats */}
          <div className="flex flex-wrap justify-center gap-8 mt-12">
            {[
              { icon: Users, value: '500+', label: 'Учнів' },
              { icon: Clock, value: '4,000+', label: 'Годин тренувань' },
              { icon: TrendingUp, value: '+145K', label: 'Elo набрано' },
              { icon: CheckCircle2, value: '98%', label: 'Задоволених' },
            ].map((stat, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="size-10 rounded-md bg-cs-panel-light flex items-center justify-center text-cs-orange border border-white/5">
                  <stat.icon size={20} />
                </div>
                <div className="text-left">
                  <p className="text-white font-display font-bold text-xl">{stat.value}</p>
                  <p className="text-cs-text-gray text-xs uppercase tracking-widest">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 w-full flex flex-col gap-24 pb-24">
        {/* Main Features - Interactive */}
        <section>
          <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-4 border-b border-white/10 pb-6">
            <div>
              <h3 className="text-cs-orange text-sm font-bold uppercase tracking-[0.2em] mb-1">
                Основні напрямки
              </h3>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-white uppercase">
                МОДУЛІ НАВЧАННЯ
              </h2>
            </div>
          </div>

          {/* Feature selector tabs */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
            {mainFeatures.map((f) => (
              <button
                key={f.id}
                onClick={() => setActiveFeature(f.id)}
                className={`p-4 rounded-lg border text-left transition-all duration-300 cursor-pointer ${
                  activeFeature === f.id
                    ? 'bg-gradient-to-br from-cs-panel-light to-cs-panel border-cs-orange/50 shadow-[0_0_20px_rgba(255,149,0,0.1)]'
                    : 'bg-cs-panel/50 border-white/10 hover:border-white/20'
                }`}
              >
                <f.icon
                  size={28}
                  className={`mb-2 ${
                    activeFeature === f.id ? 'text-cs-orange' : 'text-cs-text-gray'
                  }`}
                />
                <h4
                  className={`font-display font-bold text-sm uppercase tracking-wide ${
                    activeFeature === f.id ? 'text-white' : 'text-cs-text-gray'
                  }`}
                >
                  {f.title}
                </h4>
                <p className="text-cs-text-gray text-xs mt-1 hidden sm:block">{f.subtitle}</p>
              </button>
            ))}
          </div>

          {/* Active feature detail */}
          <div className="cs-card rounded-lg overflow-hidden">
            <div className={`h-1 bg-gradient-to-r ${active.color}`}></div>
            <div className="p-8 lg:p-10">
              <div className="flex flex-col lg:flex-row gap-10">
                {/* Left - description */}
                <div className="flex-1 flex flex-col gap-6">
                  <div className="flex items-center gap-4">
                    <div className="size-14 rounded-md bg-cs-panel-light flex items-center justify-center text-cs-orange border border-white/5">
                      <active.icon size={32} />
                    </div>
                    <div>
                      <h3 className="text-2xl md:text-3xl font-display font-bold text-white uppercase">
                        {active.title}
                      </h3>
                      <p className="text-cs-orange text-sm font-bold uppercase tracking-widest">
                        {active.subtitle}
                      </p>
                    </div>
                  </div>

                  <p className="text-cs-text-gray text-base leading-relaxed">{active.description}</p>

                  {/* Stat highlight */}
                  <div className="flex items-center gap-4 bg-cs-dark/50 border border-white/10 rounded-lg p-4 mt-2">
                    <BarChart3 className="text-cs-orange" size={24} />
                    <div>
                      <p className="text-white font-display font-bold text-2xl">
                        {active.stats.value}
                      </p>
                      <p className="text-cs-text-gray text-xs uppercase tracking-widest">
                        {active.stats.label}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Right - details list */}
                <div className="flex-1">
                  <h4 className="text-white font-bold uppercase tracking-wider text-sm mb-5">
                    Що входить
                  </h4>
                  <div className="space-y-4">
                    {active.details.map((detail, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-3 group"
                      >
                        <div className="mt-0.5 size-6 rounded bg-cs-orange/10 flex items-center justify-center shrink-0 group-hover:bg-cs-orange/20 transition-colors">
                          <CheckCircle2 className="text-cs-orange" size={14} />
                        </div>
                        <span className="text-slate-300 text-sm leading-relaxed">{detail}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Additional Skills Grid */}
        <section>
          <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-4 border-b border-white/10 pb-6">
            <div>
              <h3 className="text-cs-orange text-sm font-bold uppercase tracking-[0.2em] mb-1">
                Додаткові навички
              </h3>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-white uppercase">
                ЩО ЩЕ ТИ ВИВЧИШ
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {additionalSkills.map((skill, i) => (
              <div
                key={i}
                className="cs-card p-6 rounded-lg group cursor-default relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-cs-orange/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="text-cs-text-gray group-hover:text-cs-orange mb-4 transition-colors">
                  <skill.icon size={36} strokeWidth={1.5} />
                </div>
                <h4 className="text-base font-bold font-display uppercase tracking-wide text-white mb-2 group-hover:text-cs-orange transition-colors">
                  {skill.title}
                </h4>
                <p className="text-cs-text-gray text-sm leading-relaxed">{skill.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Process */}
        <section>
          <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-4 border-b border-white/10 pb-6">
            <div>
              <h3 className="text-cs-orange text-sm font-bold uppercase tracking-[0.2em] mb-1">
                Як це працює
              </h3>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-white uppercase">
                ПРОЦЕС ТРЕНУВАННЯ
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((step, i) => (
              <div key={i} className="relative">
                {/* Connector line */}
                {i < processSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-10 left-[calc(100%+1px)] w-[calc(100%-40px)] h-px">
                    <div className="w-full h-full bg-gradient-to-r from-cs-orange/40 to-white/10"></div>
                    <ChevronRight
                      className="absolute -right-2 -top-2 text-cs-orange/40"
                      size={16}
                    />
                  </div>
                )}

                <div className="cs-card p-6 rounded-lg h-full flex flex-col gap-4">
                  <div className="flex items-center gap-3">
                    <span className="text-cs-orange font-display font-bold text-3xl opacity-40">
                      {step.step}
                    </span>
                    <div className="size-10 rounded-md bg-cs-panel-light flex items-center justify-center text-cs-orange border border-white/5">
                      <step.icon size={22} />
                    </div>
                  </div>
                  <h4 className="text-lg font-bold font-display uppercase text-white">{step.title}</h4>
                  <p className="text-cs-text-gray text-sm leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="relative overflow-hidden rounded-lg">
          <div className="absolute inset-0 bg-gradient-to-r from-cs-orange/10 to-transparent"></div>
          <div className="absolute top-0 inset-x-0 h-1 bg-cs-orange shadow-[0_0_10px_#FF9500]"></div>
          <div className="cs-card rounded-lg p-10 lg:p-16 text-center relative">
            <h2 className="text-3xl md:text-5xl font-display font-bold text-white uppercase mb-4">
              ГОТОВИЙ ДО <span className="text-cs-orange">ПРОГРЕСУ</span>?
            </h2>
            <p className="text-cs-text-gray text-lg max-w-xl mx-auto mb-10 leading-relaxed">
              Обери свій пакет тренувань та почни шлях до вершини рейтингу вже сьогодні.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                to="/"
                className="flex items-center justify-center gap-2 bg-cs-orange text-black h-14 px-10 rounded-sm skew-x-[-10deg] font-bold text-lg hover:bg-white transition-all duration-300 shadow-[0_0_15px_rgba(255,149,0,0.15)] w-full sm:w-auto group"
              >
                <span className="skew-x-[10deg]">ОБРАТИ ПАКЕТ</span>
                <ArrowRight
                  className="group-hover:translate-x-1 transition-transform skew-x-[10deg]"
                  size={20}
                />
              </Link>
              <Link
                to="/reviews"
                className="flex items-center justify-center gap-2 bg-transparent hover:bg-white/5 text-white border border-white/20 h-14 px-10 rounded-sm skew-x-[-10deg] font-bold text-lg transition-all w-full sm:w-auto backdrop-blur-sm"
              >
                <span className="skew-x-[10deg]">ПЕРЕГЛЯНУТИ ВІДГУКИ</span>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
