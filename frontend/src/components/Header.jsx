import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import logoIcon from "../assets/icons/Logo_icon.svg";

export default function Header() {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const isMenuPage = location.pathname.includes("/menu");

  return (
    <header className="border-b border-brand-brown/20 bg-brand-cream text-brand-brown sticky top-0 z-50 w-full">
      <div className="w-full px-6 md:px-12 py-4 md:py-5 flex items-center justify-between">

        <div className="flex items-center gap-6 md:gap-10">
          <Link to="/" onClick={() => setIsMobileMenuOpen(false)}>
            <img
              src={logoIcon}
              alt="Лого"
              className="h-8 w-8 md:h-10 md:w-10"
              style={{ filter: 'brightness(0) saturate(100%) invert(27%) sepia(16%) saturate(1111%) hue-rotate(345deg) brightness(94%) contrast(91%)' }}
            />
          </Link>

          {isMenuPage && (
            <Link
              to="/"
              className="hidden md:inline-block text-sm md:text-base font-semibold uppercase tracking-widest border-b-2 border-brand-brown pb-1 hover:text-brand-burgundy hover:border-brand-burgundy transition-all"
            >
              ← На главную
            </Link>
          )}
        </div>

        <div className="hidden md:flex items-center gap-6 lg:gap-10">
          <nav className="flex gap-6 lg:gap-8 text-sm lg:text-base uppercase tracking-widest font-semibold">
            <Link to="/menu" className="hover:text-brand-burgundy transition-colors">Меню</Link>
            <a href="/#addresses" className="hover:text-brand-burgundy transition-colors">Адреса</a>
            <a href="/#about" className="hover:text-brand-burgundy transition-colors">О нас</a>
            <Link to="/profile" className="hover:text-brand-burgundy transition-colors border-l border-brand-brown/30 pl-6 ml-2">
              Профиль
            </Link>
          </nav>
        </div>

        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <span className={`block w-6 h-0.5 bg-brand-brown transition-transform ${isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
          <span className={`block w-6 h-0.5 bg-brand-brown transition-opacity ${isMobileMenuOpen ? 'opacity-0' : ''}`}></span>
          <span className={`block w-6 h-0.5 bg-brand-brown transition-transform ${isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
        </button>

      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden bg-brand-cream border-b border-brand-brown/20 px-6 py-4 flex flex-col gap-4 absolute top-full left-0 w-full shadow-lg">
          <Link to="/menu" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-bold uppercase tracking-widest border-b border-brand-brown/10 pb-2">Меню</Link>
          <a href="/#addresses" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-bold uppercase tracking-widest border-b border-brand-brown/10 pb-2">Адреса</a>
          <a href="/#about" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-bold uppercase tracking-widest border-b border-brand-brown/10 pb-2">О нас</a>
          <Link to="/profile" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-bold uppercase tracking-widest">Профиль</Link>
        </div>
      )}
    </header>
  );
}