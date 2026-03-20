import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="pt-40 pb-20 px-6 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[120px] -z-10" />
      
      <div className="max-w-4xl mx-auto text-center">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-5xl md:text-7xl font-bold tracking-tight mb-8 leading-tight"
        >
          Entre em estado de foco em <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">segundos</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-xl text-muted mb-12 max-w-2xl mx-auto leading-relaxed"
        >
          Organize sua mente, elimine distrações e produza com clareza.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button className="w-full sm:w-auto bg-primary hover:bg-primary-hover text-white px-8 py-4 rounded-xl font-medium text-lg flex items-center justify-center gap-2 transition-all hover:scale-105">
            Começar grátis
            <ArrowRight size={20} />
          </button>
          <button className="w-full sm:w-auto bg-surface hover:bg-surface-hover text-text px-8 py-4 rounded-xl font-medium text-lg transition-colors">
            Ver demonstração
          </button>
        </motion.div>
      </div>
    </section>
  );
}
