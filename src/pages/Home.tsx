import { Calendar, Flag, Zap, ExternalLink, Medal, Clock, Trophy, Check, ArrowRight, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="flex flex-col gap-24 relative z-10 w-full">
      {/* Hero Section */}
      <header className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 px-4 flex flex-col items-center overflow-hidden w-full">
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat bg-fixed pointer-events-none"
          style={{ backgroundImage: "linear-gradient(to bottom, rgba(11, 15, 18, 0.85), rgba(11, 15, 18, 1)), url('https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2670&auto=format&fit=crop')" }}
        ></div>
        <div className="absolute inset-0 z-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-cs-orange/30 via-transparent to-transparent pointer-events-none"></div>
        
        <div className="relative z-10 max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-8 lg:gap-16 w-full">
          <div className="flex-1 flex flex-col items-center lg:items-start text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-sm bg-cs-orange/10 border border-cs-orange/30 text-cs-orange text-xs font-bold tracking-widest mb-6 backdrop-blur-sm uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-cs-orange animate-pulse"></span>
              ПРИЙМАЮ НОВИХ УЧНІВ
            </div>
            
            <h1 className="text-7xl md:text-9xl font-display font-bold text-gradient-silver tracking-tight leading-[0.8] mb-4 drop-shadow-2xl">
              MARTYN
            </h1>
            <h2 className="text-xl md:text-3xl font-medium text-cs-orange tracking-[0.2em] mb-6 uppercase font-display">
              ПРОФЕСІЙНИЙ ТРЕНЕР CS2
            </h2>
            
            <div className="flex items-center gap-6 text-cs-text-gray text-sm font-bold uppercase tracking-wider mb-10 bg-cs-panel/50 px-6 py-3 rounded-md cs-border backdrop-blur-sm">
              <div className="flex items-center gap-2">
                <Calendar className="text-cs-orange" size={18} />
                <span>ВІК: 17</span>
              </div>
              <div className="w-px h-4 bg-white/20"></div>
              <div className="flex items-center gap-2">
                <Flag className="text-cs-orange" size={18} />
                <span>УКРАЇНА 🇺🇦</span>
              </div>
            </div>
            
            <p className="text-cs-text-gray text-lg md:text-xl max-w-xl mb-12 leading-relaxed">
              Вдосконалюй своє розуміння гри. Опановуй мету. Піднімайся в рейтингу з персоналізованими тренуваннями, розробленими для майбутніх про-гравців.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 w-full justify-center lg:justify-start items-center">
              <button className="flex items-center justify-center gap-2 bg-cs-orange text-black h-14 px-10 rounded-sm skew-x-[-10deg] font-bold text-lg hover:bg-white transition-all duration-300 shadow-[0_0_15px_rgba(255,149,0,0.15)] w-full sm:w-auto group">
                <span className="skew-x-[10deg]">ПОЧАТИ ТРЕНУВАННЯ</span>
                <Zap className="group-hover:translate-x-1 transition-transform skew-x-[10deg]" size={20} />
              </button>
              <Link to="/reviews" className="flex items-center justify-center gap-2 bg-transparent hover:bg-white/5 text-white border border-white/20 h-14 px-10 rounded-sm skew-x-[-10deg] font-bold text-lg transition-all w-full sm:w-auto backdrop-blur-sm group">
                <span className="skew-x-[10deg]">ПЕРЕГЛЯНУТИ ВІДГУКИ</span>
                <ExternalLink className="text-sm skew-x-[10deg] group-hover:text-cs-orange" size={18} />
              </Link>
            </div>
          </div>
          
          <div className="flex-1 relative flex justify-center lg:justify-end mt-12 lg:mt-0">
            <div className="relative w-80 md:w-96 lg:w-[450px] aspect-[3/4] rounded-lg overflow-hidden group cs-border bg-cs-panel">
              <div className="absolute inset-0 bg-gradient-to-t from-cs-dark via-transparent to-transparent opacity-80 z-10"></div>
              <div className="absolute -inset-1 bg-cs-orange/10 blur-3xl rounded-full opacity-30 group-hover:opacity-50 transition-opacity duration-500"></div>
              <img 
                src="https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2670&auto=format&fit=crop" 
                alt="Martyn CS2 Coach" 
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out grayscale-[30%] group-hover:grayscale-0"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-cs-orange/50 z-20"></div>
              <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-cs-orange/50 z-20"></div>
            </div>
          </div>
        </div>
        
        {/* Stats */}
        <div className="relative z-20 mt-20 w-full max-w-6xl px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="cs-card p-6 rounded-lg flex items-center gap-5 group">
              <div className="w-14 h-14 rounded-md bg-cs-panel-light flex items-center justify-center text-cs-orange border border-white/5 group-hover:border-cs-orange/50 transition-colors">
                <Medal size={32} />
              </div>
              <div className="text-left">
                <p className="text-4xl font-display font-bold text-white tracking-tight">3500+</p>
                <p className="text-cs-text-gray text-xs font-bold uppercase tracking-widest">Faceit Elo</p>
              </div>
            </div>
            <div className="cs-card p-6 rounded-lg flex items-center gap-5 group">
              <div className="w-14 h-14 rounded-md bg-cs-panel-light flex items-center justify-center text-cs-orange border border-white/5 group-hover:border-cs-orange/50 transition-colors">
                <Clock size={32} />
              </div>
              <div className="text-left">
                <p className="text-4xl font-display font-bold text-white tracking-tight">10,000+</p>
                <p className="text-cs-text-gray text-xs font-bold uppercase tracking-widest">ГОДИН У ГРІ</p>
              </div>
            </div>
            <div className="cs-card p-6 rounded-lg flex items-center gap-5 group">
              <div className="w-14 h-14 rounded-md bg-cs-panel-light flex items-center justify-center text-cs-orange border border-white/5 group-hover:border-cs-orange/50 transition-colors">
                <Trophy size={32} />
              </div>
              <div className="text-left">
                <p className="text-4xl font-display font-bold text-white tracking-tight">TIER 1</p>
                <p className="text-cs-text-gray text-xs font-bold uppercase tracking-widest">ПРО-ДОСВІД</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 w-full flex flex-col gap-24 pb-24">
        {/* FAQ */}
        <FaqSection />

        {/* Packages */}
        <section>
          <div className="text-center mb-16 relative">
            <div className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-64 h-32 bg-cs-orange/5 blur-3xl rounded-full"></div>
            <h3 className="text-cs-orange text-sm font-bold uppercase tracking-[0.2em] mb-2 relative z-10">Інвестуй у свої навички</h3>
            <h2 className="text-4xl md:text-6xl font-display font-bold text-white uppercase relative z-10">ПАКЕТИ ТРЕНУВАНЬ</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Basic */}
            <div className="cs-card p-8 rounded-lg flex flex-col relative overflow-hidden group border-t-4 border-t-transparent hover:border-t-cs-orange transition-all duration-300">
              <h4 className="text-3xl font-display font-bold text-white mb-1 uppercase">РОЗБІР ДЕМО</h4>
              <p className="text-cs-orange font-bold text-sm mb-8 tracking-widest uppercase">ОДНА СЕСІЯ</p>
              <div className="text-cs-text-gray text-sm leading-relaxed flex-grow space-y-4 mb-8">
                <div className="flex items-start gap-3"><Check className="text-cs-orange mt-0.5" size={18} /><span>Глибокий аналіз одного повного реплею</span></div>
                <div className="flex items-start gap-3"><Check className="text-cs-orange mt-0.5" size={18} /><span>Детальне виявлення та виправлення помилок</span></div>
                <div className="flex items-start gap-3"><Check className="text-cs-orange mt-0.5" size={18} /><span>PDF-звіт з ключовими висновками та завданнями</span></div>
              </div>
              <button className="w-full py-3 rounded-sm border border-cs-orange text-cs-orange font-bold hover:bg-cs-orange hover:text-black transition-all duration-300 uppercase tracking-widest text-sm skew-x-[-10deg]">
                <span className="skew-x-[10deg] inline-block">Обрати план</span>
              </button>
            </div>
            
            {/* Pro */}
            <div className="bg-gradient-to-b from-[#2a3036] to-[#14181C] border border-cs-orange/40 shadow-[0_0_20px_rgba(255,149,0,0.1)] p-8 rounded-lg flex flex-col relative overflow-hidden transform md:-translate-y-4 z-10">
              <div className="absolute top-0 inset-x-0 h-1 bg-cs-orange shadow-[0_0_10px_#FF9500]"></div>
              <div className="absolute top-4 right-4 bg-cs-orange text-black text-[10px] font-bold px-3 py-1 rounded-sm uppercase tracking-widest">Популярне</div>
              <h4 className="text-3xl font-display font-bold text-white mb-1 uppercase">СЕСІЯ 1-НА-1</h4>
              <p className="text-cs-orange font-bold text-sm mb-8 tracking-widest uppercase">Live Коучинг</p>
              <div className="text-gray-300 text-sm leading-relaxed flex-grow space-y-4 mb-8">
                <div className="flex items-start gap-3"><Check className="text-cs-orange mt-0.5" size={18} /><span>60-хвилинна персональна live сесія</span></div>
                <div className="flex items-start gap-3"><Check className="text-cs-orange mt-0.5" size={18} /><span>Створення персональної програми стрільби</span></div>
                <div className="flex items-start gap-3"><Check className="text-cs-orange mt-0.5" size={18} /><span>Огляд тактичного позиціювання та гранат</span></div>
                <div className="flex items-start gap-3"><Check className="text-cs-orange mt-0.5" size={18} /><span>Live запитання-відповіді та прямий фідбек</span></div>
              </div>
              <button className="w-full py-3 rounded-sm bg-cs-orange text-black font-bold hover:bg-white hover:shadow-[0_0_20px_rgba(255,255,255,0.4)] transition-all duration-300 uppercase tracking-widest text-sm flex items-center justify-center gap-2 skew-x-[-10deg]">
                <span className="skew-x-[10deg] flex items-center gap-2">Почати <ArrowRight size={18} /></span>
              </button>
            </div>
            
            {/* Elite */}
            <div className="cs-card p-8 rounded-lg flex flex-col relative overflow-hidden group border-t-4 border-t-transparent hover:border-t-cs-orange transition-all duration-300">
              <h4 className="text-3xl font-display font-bold text-white mb-1 uppercase">ПОВНЕ ОПАНУВАННЯ</h4>
              <p className="text-cs-orange font-bold text-sm mb-8 tracking-widest uppercase">Повний пакет</p>
              <div className="text-cs-text-gray text-sm leading-relaxed flex-grow space-y-4 mb-8">
                <div className="flex items-start gap-3"><Check className="text-cs-orange mt-0.5" size={18} /><span>Пакет з 5 live сесій + 2 розбори демо</span></div>
                <div className="flex items-start gap-3"><Check className="text-cs-orange mt-0.5" size={18} /><span>Комплексний довгостроковий план розвитку</span></div>
                <div className="flex items-start gap-3"><Check className="text-cs-orange mt-0.5" size={18} /><span>Постійна підтримка через Discord</span></div>
                <div className="flex items-start gap-3"><Check className="text-cs-orange mt-0.5" size={18} /><span>Пріоритетне бронювання всіх сесій</span></div>
              </div>
              <button className="w-full py-3 rounded-sm border border-cs-orange text-cs-orange font-bold hover:bg-cs-orange hover:text-black transition-all duration-300 uppercase tracking-widest text-sm skew-x-[-10deg]">
                <span className="skew-x-[10deg] inline-block">Обрати план</span>
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

const faqData = [
  {
    q: 'Як проходить перша сесія?',
    a: 'На першій сесії я аналізую твій поточний рівень: переглядаю демо, оцінюю механіку, позиціювання та прийняття рішень. Після цього складаю індивідуальний план тренувань, адаптований під твої слабкі сторони та цілі.'
  },
  {
    q: 'Який мінімальний ранг потрібен для початку тренувань?',
    a: 'Обмежень по рангу немає. Я працюю з гравцями від Silver до Global Elite та Faceit Level 10. Програма тренувань повністю адаптується під твій поточний рівень та досвід.'
  },
  {
    q: 'Скільки часу потрібно, щоб побачити результат?',
    a: 'Більшість учнів помічають покращення вже після 2-3 сесій. Стабільне зростання рейтингу зазвичай починається через 2-4 тижні регулярних тренувань. Все залежить від твоєї залученості та виконання домашніх завдань.'
  },
  {
    q: 'Чи тренуєш ти команди, а не лише соло гравців?',
    a: 'Так, я працюю як з індивідуальними гравцями, так і з командами. Для команд доступні тактичні розбори, стратегії на картах, розподіл ролей та командні практики з live-фідбеком.'
  },
  {
    q: 'Як відбувається оплата та бронювання?',
    a: 'Після вибору пакету ти отримуєш посилання на оплату. Бронювання сесії відбувається через Discord - ми узгоджуємо зручний час. Оплата приймається перед початком кожної сесії або пакету.'
  },
  {
    q: 'Що потрібно підготувати перед сесією?',
    a: 'Для розбору демо - надішли посилання на матч або файл реплею. Для live-сесії - мати стабільний інтернет, мікрофон та Discord. Рекомендую також записати свої конкретні питання заздалегідь.'
  },
  {
    q: 'Чи є підтримка між сесіями?',
    a: 'У пакеті "Повне опанування" ти отримуєш постійну підтримку через Discord між сесіями. Для інших пакетів я надаю домашні завдання та рекомендації після кожної сесії, які допоможуть закріпити результат.'
  },
];

function FaqItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-white/10 last:border-b-0">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 py-6 text-left group cursor-pointer"
      >
        <span className="text-lg font-display font-bold text-white group-hover:text-cs-orange transition-colors">
          {question}
        </span>
        <ChevronDown
          size={22}
          className={`text-cs-text-gray shrink-0 transition-transform duration-300 group-hover:text-cs-orange ${open ? 'rotate-180' : ''}`}
        />
      </button>
      <div
        className={`grid transition-all duration-300 ease-in-out ${open ? 'grid-rows-[1fr] opacity-100 pb-6' : 'grid-rows-[0fr] opacity-0'}`}
      >
        <div className="overflow-hidden">
          <p className="text-cs-text-gray leading-relaxed text-[15px]">{answer}</p>
        </div>
      </div>
    </div>
  );
}

function FaqSection() {
  return (
    <section>
      <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-4 border-b border-white/10 pb-6">
        <div>
          <h3 className="text-cs-orange text-sm font-bold uppercase tracking-[0.2em] mb-1">Відповіді на питання</h3>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white uppercase">ЧАСТІ ЗАПИТАННЯ</h2>
        </div>
      </div>

      <div className="cs-card rounded-lg p-2 md:p-8">
        {faqData.map((item, i) => (
          <FaqItem key={i} question={item.q} answer={item.a} />
        ))}
      </div>
    </section>
  );
}
