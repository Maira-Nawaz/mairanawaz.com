import { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { navLinks } from '../data/portfolio';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const sections = navLinks.map((l) => l.href.slice(1));
      const current = sections.find((id) => {
        const el = document.getElementById(id);
        if (!el) return false;
        const rect = el.getBoundingClientRect();
        return rect.top <= 120 && rect.bottom > 120;
      });
      if (current) setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const handleNav = (href) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/85 backdrop-blur-xl border-b border-[#E5EDF7]'
            : 'bg-white/0 backdrop-blur-0 border-b border-transparent'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
          <div className="flex items-center justify-between h-16 md:h-20">

            {/* Logo */}
            <a
              href="#"
              onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="flex items-center gap-3 group"
            >
              <div className="relative w-9 h-9 rounded-lg bg-[#102C55] flex items-center justify-center overflow-hidden">
                <span className="relative text-white font-semibold text-[13px] tracking-tight">MN</span>
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-[#18A9CF]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-[15px] font-semibold text-[#0E1F38] tracking-tight">Maira Nawaz</span>
                <span className="text-[10.5px] text-[#6B7A94] tracking-wide mt-0.5">Data & AI Professional</span>
              </div>
            </a>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-0.5">
              {navLinks.map((link) => {
                const id = link.href.slice(1);
                const isActive = activeSection === id;
                return (
                  <button
                    key={link.href}
                    onClick={() => handleNav(link.href)}
                    className={`nav-link ${isActive ? 'active' : ''}`}
                  >
                    {link.label}
                  </button>
                );
              })}
            </nav>

            {/* CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <button
                onClick={() => handleNav('#contact')}
                className="btn btn-primary text-[13.5px] px-5 py-2.5"
              >
                Let's Connect
                <ArrowUpRight size={15} strokeWidth={2.4} />
              </button>
            </div>

            {/* Mobile hamburger */}
            <button
              className="lg:hidden w-10 h-10 rounded-lg flex items-center justify-center text-[#0E1F38] hover:bg-[#F5F8FB] transition-colors"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-300 ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="absolute inset-0 bg-[#0B1F3E]/60 backdrop-blur-sm" onClick={() => setMenuOpen(false)} />
        <div
          className={`absolute top-0 right-0 h-full w-[88%] max-w-sm bg-white shadow-2xl flex flex-col transition-transform duration-300 ${
            menuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex items-center justify-between px-6 py-5 border-b border-[#E5EDF7]">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#102C55] flex items-center justify-center">
                <span className="text-white font-semibold text-xs">MN</span>
              </div>
              <span className="text-[#0E1F38] font-semibold text-sm">Maira Nawaz</span>
            </div>
            <button onClick={() => setMenuOpen(false)} className="w-9 h-9 rounded-lg flex items-center justify-center text-[#6B7A94] hover:bg-[#F5F8FB]">
              <X size={18} />
            </button>
          </div>
          <nav className="flex flex-col px-3 py-4 flex-1">
            {navLinks.map((link, i) => (
              <button
                key={link.href}
                onClick={() => handleNav(link.href)}
                className="text-left flex items-center justify-between px-4 py-3.5 text-[#0E1F38] hover:bg-[#F5F8FB] rounded-lg text-[15px] font-medium transition-colors group"
              >
                <span>{link.label}</span>
                <span className="text-[#18A9CF] text-xs opacity-0 group-hover:opacity-100 transition-opacity">
                  0{i + 1}
                </span>
              </button>
            ))}
          </nav>
          <div className="px-6 py-5 border-t border-[#E5EDF7]">
            <button
              onClick={() => handleNav('#contact')}
              className="btn btn-primary w-full text-sm"
            >
              Let's Connect
              <ArrowUpRight size={15} strokeWidth={2.4} />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
