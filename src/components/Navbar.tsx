import { Link, useLocation } from 'react-router-dom';
import { Gamepad2, Menu, X, ArrowRight } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Головна', path: '/' },
    { name: 'Можливості', path: '/features' },
    { name: 'Результати', path: '/results' },
    { name: 'Відгуки', path: '/reviews' },
    { name: 'Налаштування', path: '/settings' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center p-4">
      <div className="bg-cs-panel/90 backdrop-blur-md cs-border rounded-lg px-6 py-3 flex items-center gap-8 shadow-2xl max-w-5xl w-full justify-between">
        <Link to="/" className="flex items-center gap-2 text-white hover:text-cs-orange transition-colors group">
          <Gamepad2 className="text-cs-orange group-hover:animate-pulse" size={28} />
          <span className="font-display font-bold tracking-wider text-2xl mt-1">MARTYN</span>
        </Link>
        
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm font-semibold uppercase tracking-wider transition-colors ${
                location.pathname === link.path ? 'text-cs-orange' : 'text-cs-text-gray hover:text-cs-orange'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        <button className="hidden md:flex bg-cs-orange hover:bg-cs-orange-dim text-black text-sm font-bold px-6 py-2 rounded-md uppercase tracking-wider transition-all shadow-[0_0_15px_rgba(255,149,0,0.15)] hover:shadow-[0_0_25px_rgba(255,149,0,0.3)] items-center gap-2 skew-x-[-10deg]">
          <span className="skew-x-[10deg]">ЗАБРОНЮВАТИ</span>
          <ArrowRight size={18} className="skew-x-[10deg]" />
        </button>

        <button 
          className="md:hidden text-white hover:text-cs-orange transition-colors"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-20 left-4 right-4 bg-cs-panel cs-border rounded-lg p-4 flex flex-col gap-4 md:hidden shadow-2xl">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={`text-lg font-semibold uppercase tracking-wider transition-colors ${
                location.pathname === link.path ? 'text-cs-orange' : 'text-cs-text-gray hover:text-cs-orange'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <button className="bg-cs-orange text-black text-sm font-bold px-6 py-3 rounded-md uppercase tracking-wider mt-2">
            ЗАБРОНЮВАТИ СЕСІЮ
          </button>
        </div>
      )}
    </nav>
  );
}
