import { motion } from "framer-motion";
import { experience } from "../data/portfolioData";

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-primary relative">
      <div className="absolute inset-0 grid-bg opacity-50" />
      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          {/* Section header */}
          <div className="flex items-center gap-3 mb-2">
            <span className="text-cyan-500 font-mono text-sm">03.</span>
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Experience
            </h2>
            <div className="hidden sm:block flex-1 h-px bg-gradient-to-r from-cyan-500/30 to-transparent ml-4" />
          </div>
          <p className="text-slate-500 font-mono text-sm mb-12 ml-10">
            // career_path.log
          </p>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-[19px] top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500/50 via-cyan-500/20 to-transparent" />

            <div className="space-y-12">
              {experience.map((exp, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.2 }}
                  className="relative pl-14"
                >
                  {/* Timeline dot */}
                  <div className="absolute left-0 top-2">
                    <div className="w-10 h-10 rounded-full bg-surface border-2 border-cyan-500/40 flex items-center justify-center relative">
                      <div className="w-3 h-3 rounded-full bg-cyan-500 animate-pulse-glow" />
                      <div className="absolute inset-0 rounded-full bg-cyan-500/10 animate-ping" style={{ animationDuration: "3s" }} />
                    </div>
                  </div>

                  {/* Content card */}
                  <div className="bg-surface rounded-xl border border-border p-6 md:p-8 hover:border-cyan-500/20 transition-all duration-300 group hover:glow-border">
                    {/* Header */}
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-1">
                      <div>
                        <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors">
                          {exp.role}
                        </h3>
                        <p className="text-cyan-400/80 font-mono text-sm mt-0.5">
                          @ {exp.company}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono text-slate-400 bg-surface-light px-3 py-1.5 rounded-md border border-border">
                          {exp.period}
                        </span>
                      </div>
                    </div>

                    {/* Type badge */}
                    <div className="mb-5">
                      <span className="text-[10px] font-mono text-green-400 bg-green-500/10 px-2 py-0.5 rounded border border-green-500/20 uppercase tracking-wider">
                        {exp.type}
                      </span>
                    </div>

                    {/* Highlights */}
                    <ul className="space-y-3 mb-6">
                      {exp.highlights.map((item, j) => (
                        <li key={j} className="flex gap-3 text-slate-400">
                          <span className="text-cyan-500 mt-1.5 shrink-0 font-mono text-xs">
                            &gt;
                          </span>
                          <span className="text-sm leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Tech tags */}
                    <div className="flex flex-wrap gap-2 pt-4 border-t border-border">
                      {exp.technologies.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 text-xs font-mono text-cyan-400/70 bg-cyan-500/5 rounded-md border border-cyan-500/10"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
