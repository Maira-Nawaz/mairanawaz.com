import { ArrowUp } from 'lucide-react';

const currentYear = new Date().getFullYear();

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="relative bg-[#0B1F3E] overflow-hidden">
      <div className="absolute inset-0 bg-dots-dark opacity-40 pointer-events-none" />

      <div className="relative max-w-[1440px] mx-auto px-6 lg:px-10">
        <div className="relative py-6 flex items-center justify-center">
          <p className="text-white/55 text-[12px] tracking-wide text-center">
            © {currentYear} <span className="text-white/80 font-medium">Maira Nawaz</span> · Data &amp; AI Professional · Rawalpindi, Pakistan
          </p>

          <button
            onClick={scrollTop}
            className="absolute right-0 w-8 h-8 rounded-md flex items-center justify-center text-white/50 hover:text-[#7CD1E8] hover:bg-white/5 transition-all"
            aria-label="Back to top"
          >
            <ArrowUp size={13} strokeWidth={2.2} />
          </button>
        </div>
      </div>
    </footer>
  );
}
