import { Gamepad2, Youtube, MessageCircle, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-white/10 bg-cs-panel py-12 px-4">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex flex-col gap-2 items-center md:items-start">
          <div className="flex items-center gap-2 text-white group">
            <Gamepad2 className="text-cs-orange group-hover:animate-pulse" size={28} />
            <span className="font-display font-bold tracking-wider text-2xl">MARTYN</span>
          </div>
          <p className="text-cs-text-gray text-xs uppercase tracking-wider">
            © 2024 Martyn Coaching. Всі права захищено.
          </p>
        </div>

        <div className="flex items-center gap-8">
          <a href="#" className="text-cs-text-gray hover:text-cs-orange transition-colors transform hover:scale-110 duration-200">
            <Youtube size={24} />
          </a>
          <a href="#" className="text-cs-text-gray hover:text-cs-orange transition-colors transform hover:scale-110 duration-200">
            <MessageCircle size={24} />
          </a>
          <a href="#" className="text-cs-text-gray hover:text-cs-orange transition-colors transform hover:scale-110 duration-200">
            <Mail size={24} />
          </a>
        </div>

        <div className="flex gap-8 text-xs font-bold uppercase tracking-wider">
          <a href="#" className="text-cs-text-gray hover:text-cs-orange transition-colors">Політика конфіденційності</a>
          <a href="#" className="text-cs-text-gray hover:text-cs-orange transition-colors">Умови надання послуг</a>
        </div>
      </div>
    </footer>
  );
}
