import { Mouse, Monitor, Target, Terminal, Eye, Headphones, Keyboard, Download, Copy } from 'lucide-react';

export default function Settings() {
  return (
    <div className="w-full max-w-6xl mx-auto px-4 pt-32 pb-24 flex flex-col gap-8">
      <div className="flex flex-col md:flex-row justify-between gap-6 items-end border-b border-white/10 pb-8">
        <div className="flex flex-col gap-3 max-w-2xl">
          <h1 className="text-white text-4xl md:text-5xl font-black leading-tight tracking-[-0.033em] font-display uppercase">
            Мої <span className="text-cs-orange">CS2</span> Налаштування
          </h1>
          <p className="text-cs-text-gray text-lg font-normal leading-relaxed">
            Оптимізований конфіг для максимального FPS та точності. Використовуй ці налаштування як базу для свого ідеального конфігу.
          </p>
        </div>
        <button className="group flex cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-lg h-12 px-6 bg-cs-panel border border-white/10 text-white text-base font-bold leading-normal hover:border-cs-orange hover:text-cs-orange transition-all shadow-lg hover:shadow-[0_0_20px_rgba(249,164,6,0.15)]">
          <Download size={20} />
          <span>Завантажити CFG</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Mouse */}
        <div className="cs-card p-6 rounded-xl flex flex-col gap-5">
          <div className="flex items-center gap-3 mb-2">
            <div className="size-10 rounded-lg bg-cs-panel-light border border-white/10 flex items-center justify-center text-cs-orange">
              <Mouse size={24} />
            </div>
            <h3 className="text-white text-xl font-bold font-display uppercase">Миша</h3>
          </div>
          <div className="space-y-4">
            <div className="flex justify-between items-center border-b border-white/10 pb-2">
              <span className="text-slate-400 text-sm">DPI</span>
              <span className="text-white font-mono font-bold">400</span>
            </div>
            <div className="flex justify-between items-center border-b border-white/10 pb-2">
              <span className="text-slate-400 text-sm">Sensitivity</span>
              <span className="text-white font-mono font-bold">2.20</span>
            </div>
            <div className="flex justify-between items-center border-b border-white/10 pb-2">
              <span className="text-slate-400 text-sm">eDPI</span>
              <span className="text-cs-orange font-mono font-bold">880</span>
            </div>
            <div className="flex justify-between items-center border-b border-white/10 pb-2">
              <span className="text-slate-400 text-sm">Zoom Sensitivity</span>
              <span className="text-white font-mono font-bold">1.00</span>
            </div>
            <div className="flex justify-between items-center border-b border-white/10 pb-2">
              <span className="text-slate-400 text-sm">Hz</span>
              <span className="text-white font-mono font-bold">1000</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-400 text-sm">Windows Sens</span>
              <span className="text-white font-mono font-bold">6/11</span>
            </div>
          </div>
        </div>

        {/* Video */}
        <div className="cs-card p-6 rounded-xl flex flex-col gap-5">
          <div className="flex items-center gap-3 mb-2">
            <div className="size-10 rounded-lg bg-cs-panel-light border border-white/10 flex items-center justify-center text-cs-orange">
              <Monitor size={24} />
            </div>
            <h3 className="text-white text-xl font-bold font-display uppercase">Відео</h3>
          </div>
          <div className="space-y-4">
            <div className="flex justify-between items-center border-b border-white/10 pb-2">
              <span className="text-slate-400 text-sm">Resolution</span>
              <span className="text-white font-mono font-bold">1280x960</span>
            </div>
            <div className="flex justify-between items-center border-b border-white/10 pb-2">
              <span className="text-slate-400 text-sm">Aspect Ratio</span>
              <span className="text-cs-orange font-mono font-bold">4:3 Stretched</span>
            </div>
            <div className="flex justify-between items-center border-b border-white/10 pb-2">
              <span className="text-slate-400 text-sm">Mode</span>
              <span className="text-white font-mono font-bold">Fullscreen</span>
            </div>
            <div className="flex justify-between items-center border-b border-white/10 pb-2">
              <span className="text-slate-400 text-sm">Brightness</span>
              <span className="text-white font-mono font-bold">110%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-400 text-sm">Shadow Quality</span>
              <span className="text-white font-mono font-bold">High</span>
            </div>
          </div>
        </div>

        {/* Crosshair */}
        <div className="cs-card p-6 rounded-xl flex flex-col gap-5">
          <div className="flex items-center gap-3 mb-2">
            <div className="size-10 rounded-lg bg-cs-panel-light border border-white/10 flex items-center justify-center text-cs-orange">
              <Target size={24} />
            </div>
            <h3 className="text-white text-xl font-bold font-display uppercase">Приціл</h3>
          </div>
          <div className="relative w-full aspect-[2/1] bg-cs-panel-light rounded-lg border border-white/10 overflow-hidden flex items-center justify-center">
            <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
            <div className="relative z-10">
              <div className="absolute bg-[#00ff00] w-[2px] h-[10px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>
              <div className="absolute bg-[#00ff00] h-[2px] w-[10px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>
            </div>
          </div>
          <div className="bg-cs-dark p-3 rounded border border-white/10 font-mono text-xs text-slate-400 break-all select-all hover:text-white transition-colors cursor-text">
            CSGO-Jraf8-bmbp5-vGf9n-R3f8j-82NCN
          </div>
          <button className="w-full mt-auto py-2 rounded bg-cs-orange/10 text-cs-orange border border-cs-orange/20 text-sm font-bold hover:bg-cs-orange hover:text-black transition-all">
            Копіювати код
          </button>
        </div>

        {/* Launch Options */}
        <div className="lg:col-span-3 cs-card p-6 rounded-xl flex flex-col gap-5">
          <div className="flex items-center gap-3">
            <div className="size-10 rounded-lg bg-cs-panel-light border border-white/10 flex items-center justify-center text-cs-orange">
              <Terminal size={24} />
            </div>
            <h3 className="text-white text-xl font-bold font-display uppercase">Параметри запуску</h3>
          </div>
          <div className="flex flex-col md:flex-row gap-4 items-center">
            <div className="flex-grow w-full bg-cs-dark p-4 rounded-lg border border-white/10 font-mono text-sm text-slate-300 break-all">
              -novid -tickrate 128 -freq 240 +exec autoexec.cfg -allow_third_party_software
            </div>
            <button className="shrink-0 flex items-center gap-2 px-6 py-3 rounded-lg bg-cs-orange text-black font-bold hover:bg-white transition-colors shadow-[0_0_15px_rgba(255,149,0,0.15)]">
              <Copy size={20} />
              <span>Копіювати</span>
            </button>
          </div>
        </div>

        {/* Viewmodel */}
        <div className="lg:col-span-3 cs-card p-6 rounded-xl flex flex-col gap-5">
          <div className="flex items-center gap-3">
            <div className="size-10 rounded-lg bg-cs-panel-light border border-white/10 flex items-center justify-center text-cs-orange">
              <Eye size={24} />
            </div>
            <h3 className="text-white text-xl font-bold font-display uppercase">Viewmodel</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-cs-dark p-3 rounded border border-white/10 flex flex-col gap-1">
              <span className="text-slate-400 text-xs uppercase tracking-wider">FOV</span>
              <span className="text-white font-mono font-bold">68</span>
            </div>
            <div className="bg-cs-dark p-3 rounded border border-white/10 flex flex-col gap-1">
              <span className="text-slate-400 text-xs uppercase tracking-wider">Offset X</span>
              <span className="text-white font-mono font-bold">2.5</span>
            </div>
            <div className="bg-cs-dark p-3 rounded border border-white/10 flex flex-col gap-1">
              <span className="text-slate-400 text-xs uppercase tracking-wider">Offset Y</span>
              <span className="text-white font-mono font-bold">0</span>
            </div>
            <div className="bg-cs-dark p-3 rounded border border-white/10 flex flex-col gap-1">
              <span className="text-slate-400 text-xs uppercase tracking-wider">Offset Z</span>
              <span className="text-white font-mono font-bold">-1.5</span>
            </div>
          </div>
          <div className="w-full bg-cs-dark p-3 rounded border border-white/10 font-mono text-xs text-slate-400 mt-2">
            viewmodel_fov 68; viewmodel_offset_x 2.5; viewmodel_offset_y 0; viewmodel_offset_z -1.5; viewmodel_presetpos 3; cl_viewmodel_shift_left_amt 1.5; cl_viewmodel_shift_right_amt 0.75; viewmodel_recoil 0; cl_righthand 1;
          </div>
        </div>
        
        {/* Gear */}
        <div className="lg:col-span-3 mt-8">
            <h2 className="text-3xl font-display font-bold text-white uppercase mb-6">Мої <span className="text-cs-orange">Девайси</span></h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="cs-card p-6 rounded-xl flex flex-col gap-4">
                    <div className="flex items-center gap-3">
                        <Mouse className="text-cs-orange" size={24} />
                        <h3 className="text-white font-bold uppercase">Мишка</h3>
                    </div>
                    <p className="text-slate-300">Logitech G Pro X Superlight</p>
                    <p className="text-xs text-slate-500 uppercase tracking-wider mt-auto">Wireless / 63g</p>
                </div>
                <div className="cs-card p-6 rounded-xl flex flex-col gap-4">
                    <div className="flex items-center gap-3">
                        <Keyboard className="text-cs-orange" size={24} />
                        <h3 className="text-white font-bold uppercase">Клавіатура</h3>
                    </div>
                    <p className="text-slate-300">Wooting 60HE</p>
                    <p className="text-xs text-slate-500 uppercase tracking-wider mt-auto">Rapid Trigger / Analog</p>
                </div>
                <div className="cs-card p-6 rounded-xl flex flex-col gap-4">
                    <div className="flex items-center gap-3">
                        <Headphones className="text-cs-orange" size={24} />
                        <h3 className="text-white font-bold uppercase">Гарнітура</h3>
                    </div>
                    <p className="text-slate-300">HyperX Cloud II</p>
                    <p className="text-xs text-slate-500 uppercase tracking-wider mt-auto">7.1 Surround</p>
                </div>
                <div className="cs-card p-6 rounded-xl flex flex-col gap-4">
                    <div className="flex items-center gap-3">
                        <Monitor className="text-cs-orange" size={24} />
                        <h3 className="text-white font-bold uppercase">Монітор</h3>
                    </div>
                    <p className="text-slate-300">BenQ Zowie XL2546K</p>
                    <p className="text-xs text-slate-500 uppercase tracking-wider mt-auto">240Hz / DyAc+</p>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}
