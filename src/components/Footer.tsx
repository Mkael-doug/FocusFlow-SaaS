import { Brain } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-surface/50 border-t border-white/5 py-12 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2">
          <Brain size={24} className="text-primary" />
          <span className="font-display font-bold text-xl">FocusFlow</span>
        </div>
        
        <div className="flex gap-8 text-sm text-muted">
          <a href="#" className="hover:text-text transition-colors">Termos de Uso</a>
          <a href="#" className="hover:text-text transition-colors">Privacidade</a>
          <a href="#" className="hover:text-text transition-colors">Contato</a>
        </div>
        
        <div className="text-sm text-muted">
          © {new Date().getFullYear()} FocusFlow. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
}
