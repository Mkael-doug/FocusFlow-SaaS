import { motion } from 'motion/react';
import { Target, Maximize, Clock } from 'lucide-react';

const pillars = [
  {
    icon: <Target size={24} />,
    title: "Foco guiado",
    description: "Sessões estruturadas que treinam seu cérebro a manter a concentração."
  },
  {
    icon: <Maximize size={24} />,
    title: "Ambiente limpo",
    description: "Uma interface minimalista que remove tudo que não importa no momento."
  },
  {
    icon: <Clock size={24} />,
    title: "Controle total do tempo",
    description: "Técnicas comprovadas para balancear trabalho profundo e descanso."
  }
];

export default function Solution() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6">FocusFlow resolve isso</h2>
          <p className="text-xl text-muted">
            FocusFlow cria um ambiente onde foco não é esforço — é natural.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {pillars.map((pillar, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-gradient-to-b from-surface to-background p-5 sm:p-8 rounded-2xl border border-white/5 relative overflow-hidden group break-words"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-2xl group-hover:bg-primary/20 transition-colors" />
              <div className="w-12 h-12 bg-primary/20 text-primary rounded-xl flex items-center justify-center mb-6 relative z-10">
                {pillar.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 relative z-10">{pillar.title}</h3>
              <p className="text-muted leading-relaxed relative z-10">{pillar.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
