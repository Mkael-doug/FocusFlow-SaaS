import { Brain } from 'lucide-react';
import React from 'react';

export default function Navbar() {
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 md:px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-primary/20 flex items-center justify-center text-primary">
            <Brain className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
          <span className="font-display font-bold text-lg sm:text-xl tracking-tight">FocusFlow</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted">
          <a href="#features" onClick={(e) => handleScroll(e, 'features')} className="hover:text-text transition-colors">Features</a>
          <a href="#how-it-works" onClick={(e) => handleScroll(e, 'how-it-works')} className="hover:text-text transition-colors">Como funciona</a>
          <a href="#benefits" onClick={(e) => handleScroll(e, 'benefits')} className="hover:text-text transition-colors">Benefícios</a>
        </div>
        <button className="bg-primary hover:bg-primary-hover text-white px-4 py-2 text-sm md:px-6 md:py-2.5 md:text-base rounded-xl font-medium transition-colors whitespace-nowrap">
          Começar grátis
        </button>
      </div>
    </nav>
  );
}
