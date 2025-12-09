import React, { useState, useEffect } from 'react';
import { ShieldCheck, Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../constants';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-navy-950/95 backdrop-blur-md shadow-lg py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-4 flex justify-between items-center">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <ShieldCheck className="w-8 h-8 text-gold-500 group-hover:text-gold-400 transition-colors" />
          <div className="flex flex-col">
            <span className="text-[23px] font-serif font-bold tracking-wider text-white">ACEGUARD</span>
            <span className="text-[13px] text-gray-400 tracking-[0.2em] uppercase">Premium Security</span>
          </div>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-[19px] font-medium text-gray-300 hover:text-gold-500 transition-colors uppercase tracking-widest"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#payment"
            className="px-6 py-2 bg-gold-600 hover:bg-gold-500 text-white text-[19px] font-bold rounded-sm transition-all transform hover:-translate-y-0.5 shadow-lg shadow-gold-500/20"
          >
            서비스 신청
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-navy-900 border-t border-navy-800 p-4 flex flex-col gap-4 shadow-2xl">
          {NAV_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-gray-300 hover:text-gold-500 py-2 border-b border-navy-800 text-[21px]"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <a
            href="#payment"
            className="w-full text-center py-3 bg-gold-600 text-white font-bold rounded-sm text-[21px]"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            서비스 신청하기
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;