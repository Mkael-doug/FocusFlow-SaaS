import { motion } from 'motion/react';
import { TrendingUp, ShieldOff, Settings } from 'lucide-react';

const benefits = [
  {
    icon: <TrendingUp size={24} />,
    title: "Mais produtividade",
    description: "Faça em 2 horas o que você costumava fazer em 8."
  },
  {
    icon: <ShieldOff size={24} />,
    title: "Menos distração",
    description: "Proteja sua atenção das armadilhas digitais modernas."
  },
  {
    icon: <Settings size={24} />,
    title: "Mais controle",
    description: "Seja o mestre do seu próprio tempo e energia."
  }
];

export default function Benefits() {
  return (
    <section id="benefits" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Por que escolher o FocusFlow?</h2>
          <p className="text-xl text-muted">
            Benefícios reais para quem leva o próprio tempo a sério.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center"
            >
              <div className="w-16 h-16 mx-auto bg-surface border border-white/10 rounded-2xl flex items-center justify-center text-primary mb-6 shadow-lg shadow-primary/5">
                {benefit.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{benefit.title}</h3>
              <p className="text-muted leading-relaxed">{benefit.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
