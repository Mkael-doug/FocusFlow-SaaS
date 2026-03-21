import { motion } from 'motion/react';
import { Activity, CheckCircle2, Flame, LayoutDashboard, Timer, Settings, PieChart } from 'lucide-react';

export default function DashboardPreview() {
  return (
    <section className="py-24 px-6 bg-surface/30 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Visualize seu progresso</h2>
          <p className="text-xl text-muted">
            Acompanhe sua evolução e entenda seus padrões de produtividade.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative max-w-5xl mx-auto"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary rounded-[32px] blur opacity-30" />
          <div className="relative bg-[#0B1120] border border-white/10 rounded-[32px] shadow-2xl overflow-hidden flex flex-col">
            
            {/* Window Controls (macOS style) */}
            <div className="h-12 bg-surface/80 border-b border-white/5 flex items-center px-6 gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
            </div>

            <div className="flex flex-col md:flex-row">
              {/* Sidebar */}
              <div className="hidden md:flex flex-col gap-6 p-6 border-r border-white/5 w-64 bg-surface/20">
                <div className="flex items-center gap-3 text-primary font-medium bg-primary/10 px-4 py-3 rounded-xl">
                  <LayoutDashboard size={20} />
                  <span>Dashboard</span>
                </div>
                <div className="flex items-center gap-3 text-muted hover:text-text px-4 py-3 rounded-xl transition-colors cursor-pointer">
                  <Timer size={20} />
                  <span>Sessões</span>
                </div>
                <div className="flex items-center gap-3 text-muted hover:text-text px-4 py-3 rounded-xl transition-colors cursor-pointer">
                  <PieChart size={20} />
                  <span>Relatórios</span>
                </div>
                <div className="flex items-center gap-3 text-muted hover:text-text px-4 py-3 rounded-xl transition-colors cursor-pointer mt-auto">
                  <Settings size={20} />
                  <span>Configurações</span>
                </div>
              </div>

              {/* Main Content */}
              <div className="flex-1 p-6 md:p-8">
                {/* Fake Dashboard Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                  <div>
                    <h3 className="text-2xl font-bold">Visão Geral</h3>
                    <p className="text-muted">Seu desempenho nesta semana</p>
                  </div>
                  <div className="flex gap-2">
                    <span className="px-4 py-2 bg-surface rounded-lg text-sm font-medium cursor-pointer">Hoje</span>
                    <span className="px-4 py-2 bg-primary/20 text-primary rounded-lg text-sm font-medium cursor-pointer">Semana</span>
                  </div>
                </div>

                {/* Fake Stats Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-8">
                  <div className="bg-surface p-5 sm:p-6 rounded-2xl border border-white/5 break-words">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 bg-primary/20 text-primary rounded-xl flex items-center justify-center">
                        <Activity size={20} />
                      </div>
                      <span className="font-medium text-muted">Horas de Foco</span>
                    </div>
                    <div className="text-3xl font-bold mb-1">24.5h</div>
                    <div className="text-accent text-sm flex flex-wrap items-center gap-1">
                      <span>+12% vs semana passada</span>
                    </div>
                  </div>
                  
                  <div className="bg-surface p-5 sm:p-6 rounded-2xl border border-white/5 break-words">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 bg-accent/20 text-accent rounded-xl flex items-center justify-center">
                        <CheckCircle2 size={20} />
                      </div>
                      <span className="font-medium text-muted">Sessões Concluídas</span>
                    </div>
                    <div className="text-3xl font-bold mb-1">42</div>
                    <div className="text-accent text-sm flex flex-wrap items-center gap-1">
                      <span>+5 vs semana passada</span>
                    </div>
                  </div>

                  <div className="bg-surface p-5 sm:p-6 rounded-2xl border border-white/5 break-words">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 bg-orange-500/20 text-orange-500 rounded-xl flex items-center justify-center">
                        <Flame size={20} />
                      </div>
                      <span className="font-medium text-muted">Ofensiva Atual</span>
                    </div>
                    <div className="text-3xl font-bold mb-1">12 dias</div>
                    <div className="text-muted text-sm flex flex-wrap items-center gap-1">
                      <span>Seu recorde é 15 dias</span>
                    </div>
                  </div>
                </div>

                {/* Fake Chart Area */}
                <div className="bg-surface rounded-2xl border border-white/5 p-4 sm:p-6 h-64 flex items-end gap-1 sm:gap-2 md:gap-4 justify-between mt-8 overflow-x-hidden">
                  {[40, 70, 45, 90, 65, 85, 50].map((height, i) => (
                    <div key={i} className="w-full h-full flex flex-col justify-end group cursor-pointer">
                      <motion.div 
                        initial={{ height: 0 }}
                        whileInView={{ height: `${height}%` }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1, duration: 0.8, type: "spring" }}
                        className={`w-full relative rounded-t-lg ${i === 3 ? 'bg-primary' : 'bg-primary/40 group-hover:bg-primary/60'} transition-colors`}
                      >
                        <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-primary text-white px-3 py-1.5 rounded-lg text-xs font-bold opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ease-out whitespace-nowrap shadow-lg shadow-primary/20 pointer-events-none z-10">
                          {height}% focado
                          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-primary rotate-45" />
                        </div>
                      </motion.div>
                      <div className="text-center mt-4 text-sm text-muted">
                        {['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'][i]}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
