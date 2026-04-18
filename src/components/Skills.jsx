import { motion } from "framer-motion";
import { skills } from "../data/portfolioData";

const categoryIcons = {
  Frontend: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  ),
  Backend: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
    </svg>
  ),
  Database: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
    </svg>
  ),
  "DevOps & AI": (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
    </svg>
  ),
};

const categoryColors = {
  Frontend: { bar: "bg-cyan-500", glow: "shadow-cyan-500/20", text: "text-cyan-400" },
  Backend: { bar: "bg-purple-500", glow: "shadow-purple-500/20", text: "text-purple-400" },
  Database: { bar: "bg-emerald-500", glow: "shadow-emerald-500/20", text: "text-emerald-400" },
  "DevOps & AI": { bar: "bg-amber-500", glow: "shadow-amber-500/20", text: "text-amber-400" },
};

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-surface relative">
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          {/* Section header */}
          <div className="flex items-center gap-3 mb-2">
            <span className="text-cyan-500 font-mono text-sm">02.</span>
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Tech Stack
            </h2>
            <div className="hidden sm:block flex-1 h-px bg-gradient-to-r from-cyan-500/30 to-transparent ml-4" />
          </div>
          <p className="text-slate-500 font-mono text-sm mb-12 ml-10">
            // technologies_i_work_with
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            {skills.map((group, gi) => {
              const colors = categoryColors[group.category];
              return (
                <motion.div
                  key={group.category}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: gi * 0.1 }}
                  className="bg-primary/80 rounded-xl border border-border p-6 hover:border-cyan-500/20 transition-all duration-300 group"
                >
                  {/* Card header */}
                  <div className="flex items-center gap-3 mb-6">
                    <div
                      className={`w-10 h-10 rounded-lg bg-surface-light flex items-center justify-center ${colors.text} border border-border`}
                    >
                      {categoryIcons[group.category]}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white">
                        {group.category}
                      </h3>
                      <p className="text-xs font-mono text-slate-500">
                        {group.items.length} skills
                      </p>
                    </div>
                  </div>

                  {/* Skill bars */}
                  <div className="space-y-4">
                    {group.items.map((skill, si) => (
                      <div key={skill.name}>
                        <div className="flex justify-between mb-1.5">
                          <span className="text-sm text-slate-300 font-mono">
                            {skill.name}
                          </span>
                          <span className="text-xs text-slate-500 font-mono">
                            {skill.level}%
                          </span>
                        </div>
                        <div className="h-1.5 bg-surface-light rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{
                              duration: 1,
                              delay: gi * 0.1 + si * 0.05,
                              ease: "easeOut",
                            }}
                            className={`h-full rounded-full ${colors.bar} ${colors.glow} shadow-lg`}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
