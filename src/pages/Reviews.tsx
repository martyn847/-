import { Star, Play, CheckCircle2 } from 'lucide-react';

const reviews = [
  {
    id: 1,
    name: 'Sasha_CS',
    time: '2 дні тому',
    before: 'Lvl 4',
    after: 'Lvl 8',
    text: '"Мартин пояснив макро-гру так, як я ніколи раніше не розумів. За два місяці я підняв 800 ело. Тренування структуровані, без води."',
    avatar: 'https://i.pravatar.cc/150?u=1'
  },
  {
    id: 2,
    name: 'KilleR_UA',
    time: '1 тиждень тому',
    before: 'Lvl 7',
    after: 'Lvl 10',
    text: '"Нарешті апнув 10 лвл! Дякую за розбір демок і роботу над помилками. Найкраща інвестиція в скіл."',
    avatar: 'https://i.pravatar.cc/150?u=2',
    goal: true
  },
  {
    id: 3,
    name: 'Anna_AWP',
    time: '2 тижні тому',
    before: 'Lvl 3',
    after: 'Lvl 6',
    text: '"Дуже крутий підхід до навчання новачків. Все чітко, зрозуміло і без нервів. Рекомендую!"',
    avatar: 'https://i.pravatar.cc/150?u=3'
  },
  {
    id: 4,
    name: 'Dmytro_B',
    time: 'Місяць тому',
    video: true,
    text: '"Відео про мої враження від коучингу..."',
    avatar: 'https://i.pravatar.cc/150?u=4'
  },
  {
    id: 5,
    name: 'Ghost_Rider',
    time: 'Місяць тому',
    before: 'Lvl 5',
    after: 'Lvl 9',
    text: '"Покращив розуміння позиціонування. Раніше просто бігав і стріляв, тепер думаю."',
    avatar: 'https://i.pravatar.cc/150?u=5'
  },
  {
    id: 6,
    name: 'Elena_Pro',
    time: '2 місяці тому',
    before: 'Lvl 2',
    after: 'Lvl 6',
    text: '"Чесно кажучи, не думала що тренер може так сильно вплинути на гру. Це було вау!"',
    avatar: 'https://i.pravatar.cc/150?u=6'
  }
];

export default function Reviews() {
  return (
    <div className="w-full max-w-6xl mx-auto px-4 pt-32 pb-24 flex flex-col gap-8">
      <div className="flex flex-col md:flex-row justify-between gap-6 items-end border-b border-white/10 pb-8">
        <div className="flex flex-col gap-3 max-w-2xl">
          <h1 className="text-white text-4xl md:text-5xl font-black leading-tight tracking-[-0.033em] font-display uppercase">
            Історії успіху <span className="text-cs-orange">учнів</span>
          </h1>
          <p className="text-cs-text-gray text-lg font-normal leading-relaxed">
            Реальні результати. Від сільвера до глобала, від 1-го до 10-го рівня Faceit. Дивись, як ми піднімаємо Elo разом.
          </p>
        </div>
        
        <div className="flex gap-4 md:gap-8 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
          <div className="flex flex-col gap-1 pr-4 border-r border-white/10 min-w-[100px]">
            <span className="text-cs-text-gray text-sm font-medium uppercase tracking-wider">Elo Gained</span>
            <span className="text-white text-2xl font-bold font-display">+145,000</span>
          </div>
          <div className="flex flex-col gap-1 pr-4 border-r border-white/10 min-w-[100px]">
            <span className="text-cs-text-gray text-sm font-medium uppercase tracking-wider">Students</span>
            <span className="text-white text-2xl font-bold font-display">500+</span>
          </div>
          <div className="flex flex-col gap-1 min-w-[100px]">
            <span className="text-cs-text-gray text-sm font-medium uppercase tracking-wider">Lvl 10s</span>
            <span className="text-white text-2xl font-bold font-display">85</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reviews.map((review) => (
          <div key={review.id} className="cs-card p-6 rounded-xl flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-full overflow-hidden bg-cs-panel border border-white/10">
                  <img src={review.avatar} alt={review.name} className="h-full w-full object-cover" />
                </div>
                <div>
                  <p className="text-white font-bold leading-tight">{review.name}</p>
                  <p className="text-cs-text-gray text-xs">{review.time}</p>
                </div>
              </div>
              <div className="bg-cs-panel rounded px-2 py-1 border border-white/10">
                <CheckCircle2 className="text-cs-orange" size={16} />
              </div>
            </div>

            {review.video ? (
              <div className="relative w-full aspect-video bg-black rounded-lg overflow-hidden border border-white/10 group-hover:border-cs-orange/30 transition-colors cursor-pointer group">
                <img src="https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=600&auto=format&fit=crop" alt="Video thumbnail" className="w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <button className="size-12 rounded-full bg-cs-orange/90 text-black flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg shadow-cs-orange/20">
                    <Play size={24} fill="currentColor" />
                  </button>
                </div>
              </div>
            ) : (
              <div className={`flex items-center justify-between rounded-lg p-3 border ${review.goal ? 'bg-gradient-to-r from-cs-dark/50 to-cs-orange/10 border-cs-orange/20' : 'bg-cs-dark/50 border-white/10'}`}>
                <div className="flex flex-col items-center">
                  <span className="text-xs text-slate-400 font-mono">BEFORE</span>
                  <div className="flex items-center gap-1">
                    <span className="text-slate-300 font-bold">{review.before}</span>
                  </div>
                </div>
                <div className="h-[1px] flex-1 bg-gradient-to-r from-slate-700 via-cs-orange to-cs-orange mx-3 relative top-[1px]">
                  <div className="absolute -right-1 -top-1.5 text-cs-orange">→</div>
                </div>
                <div className="flex flex-col items-center">
                  <span className={`text-xs font-mono ${review.goal ? 'text-cs-orange font-bold' : 'text-cs-orange'}`}>{review.goal ? 'GOAL' : 'AFTER'}</span>
                  <div className="flex items-center gap-1">
                    {review.goal && <Star className="text-cs-orange animate-pulse" size={16} fill="currentColor" />}
                    <span className={`${review.goal ? 'text-cs-orange font-black' : 'text-white font-bold'} text-lg`}>{review.after}</span>
                  </div>
                </div>
              </div>
            )}

            <p className="text-slate-300 text-sm leading-relaxed font-body">
              {review.text}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
