import { motion } from 'motion/react';

const steps = [
  {
    number: "01",
    title: "Escolha sua sessão",
    description: "Defina o que você precisa fazer e quanto tempo vai dedicar a isso."
  },
  {
    number: "02",
    title: "Ative o foco",
    description: "O timer inicia, as notificações somem e você entra em flow."
  },
  {
    number: "03",
    title: "Acompanhe seu progresso",
    description: "Veja suas estatísticas e entenda seus picos de produtividade."
  }
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 px-6 bg-surface/30">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Como funciona</h2>
          <p className="text-xl text-muted">
            Três passos simples para recuperar sua produtividade.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 relative">
          <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-0.5 bg-gradient-to-r from-primary/0 via-primary/50 to-primary/0" />
          
          {steps.map((step, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative text-center"
            >
              <div className="w-24 h-24 mx-auto bg-surface border-2 border-primary/30 rounded-full flex items-center justify-center text-3xl font-bold text-primary mb-6 relative z-10">
                {step.number}
              </div>
              <h3 className="text-xl font-bold mb-3">{step.title}</h3>
              <p className="text-muted leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
