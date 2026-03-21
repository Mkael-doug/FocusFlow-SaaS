import { motion } from 'motion/react';
import { Timer, Sliders, Layout, BarChart2 } from 'lucide-react';

const features = [
  {
    icon: <Timer size={24} />,
    title: "Timer inteligente",
    description: "Pomodoro adaptável ao seu ritmo de trabalho."
  },
  {
    icon: <Sliders size={24} />,
    title: "Sessões personalizadas",
    description: "Crie presets para diferentes tipos de tarefas."
  },
  {
    icon: <Layout size={24} />,
    title: "Interface limpa",
    description: "Design minimalista que não compete pela sua atenção."
  },
  {
    icon: <BarChart2 size={24} />,
    title: "Estatísticas de desempenho",
    description: "Insights reais sobre como você gasta seu tempo."
  }
];

export default function Features() {
  return (
    <section id="features" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Tudo que você precisa para focar</h2>
              <p className="text-xl text-muted mb-12">
                Ferramentas desenhadas especificamente para manter você no estado de flow por mais tempo.
              </p>
            </motion.div>
            
            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-surface p-5 sm:p-6 rounded-2xl border border-white/5 break-words"
                >
                  <div className="w-10 h-10 bg-secondary/20 text-secondary rounded-lg flex items-center justify-center mb-4">
                    {feature.icon}
                  </div>
                  <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
                  <p className="text-muted text-sm leading-relaxed">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-secondary/20 rounded-3xl blur-3xl" />
            <div className="relative bg-surface border border-white/10 rounded-3xl p-5 sm:p-8 shadow-2xl break-words">
              <div className="flex flex-wrap items-center justify-between mb-8 gap-2">
                <div>
                  <h4 className="font-bold text-lg">Sessão Atual</h4>
                  <p className="text-muted text-sm">Deep Work - Desenvolvimento</p>
                </div>
                <div className="w-3 h-3 bg-accent rounded-full animate-pulse" />
              </div>
              
              <div className="flex justify-center mb-8">
                <div className="relative w-48 h-48 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="4" className="text-surface-hover" />
                    <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="4" strokeDasharray="283" strokeDashoffset="70" className="text-primary" strokeLinecap="round" />
                  </svg>
                  <div className="absolute text-center">
                    <span className="text-4xl font-display font-bold">32:14</span>
                    <span className="block text-muted text-sm mt-1">restantes</span>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-center gap-2 sm:gap-4 mt-8">
                <button className="bg-surface-hover hover:bg-white/10 px-4 sm:px-6 py-3 rounded-xl font-medium transition-colors w-full sm:w-auto">Pausar</button>
                <button className="bg-primary hover:bg-primary-hover px-4 sm:px-6 py-3 rounded-xl font-medium transition-colors w-full sm:w-auto">Concluir</button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
