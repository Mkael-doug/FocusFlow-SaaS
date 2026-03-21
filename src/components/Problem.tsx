import { motion } from 'motion/react';
import { BellRing, LayoutGrid, ZapOff } from 'lucide-react';

const problems = [
  {
    icon: <BellRing size={24} />,
    title: "Notificações constantes",
    description: "A cada notificação, sua atenção se fragmenta e você perde o fio da meada."
  },
  {
    icon: <LayoutGrid size={24} />,
    title: "Falta de estrutura",
    description: "Sem um método claro, as horas passam e as tarefas mais importantes ficam para trás."
  },
  {
    icon: <ZapOff size={24} />,
    title: "Ambiente caótico",
    description: "Múltiplas abas, aplicativos e janelas abertas sugam sua energia mental."
  }
];

export default function Problem() {
  return (
    <section className="py-24 px-6 bg-surface/30">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Por que é tão difícil se concentrar?</h2>
          <p className="text-xl text-muted">
            A cada notificação, sua atenção se fragmenta. A cada distração, seu tempo se perde.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {problems.map((problem, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-surface p-5 sm:p-8 rounded-2xl border border-white/5 break-words"
            >
              <div className="w-12 h-12 bg-red-500/10 text-red-400 rounded-xl flex items-center justify-center mb-6">
                {problem.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{problem.title}</h3>
              <p className="text-muted leading-relaxed">{problem.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
