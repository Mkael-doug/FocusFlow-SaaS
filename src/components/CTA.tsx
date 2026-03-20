import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function CTA() {
  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-primary/10" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-full bg-primary/20 blur-[100px] -z-10" />
      
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-6xl font-bold mb-8"
        >
          Pare de tentar se concentrar.<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Comece a focar de verdade.</span>
        </motion.h2>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-xl text-muted mb-10"
        >
          Comece agora e transforme sua forma de trabalhar.
        </motion.p>
        
        <motion.form 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-lg mx-auto"
          onSubmit={(e) => e.preventDefault()}
        >
          <input 
            type="email" 
            placeholder="Seu melhor e-mail" 
            required
            className="w-full bg-surface border border-white/10 rounded-xl px-6 py-4 text-text focus:outline-none focus:border-primary transition-colors"
          />
          <button 
            type="submit"
            className="w-full sm:w-auto bg-primary hover:bg-primary-hover text-white px-8 py-4 rounded-xl font-medium text-lg flex items-center justify-center gap-2 transition-all hover:scale-105 shadow-xl shadow-primary/20 whitespace-nowrap"
          >
            Inscrever-se
            <ArrowRight size={20} />
          </button>
        </motion.form>
      </div>
    </section>
  );
}
