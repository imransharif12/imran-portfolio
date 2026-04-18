import { motion } from "framer-motion";
import { projects } from "../data/portfolioData";

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-surface relative">
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-3 mb-2">
            <span className="text-cyan-500 font-mono text-sm">02.</span>
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Selected case studies
            </h2>
            <div className="hidden sm:block flex-1 h-px bg-gradient-to-r from-cyan-500/30 to-transparent ml-4" />
          </div>
          <p className="text-slate-500 font-mono text-sm mb-12 ml-10">
            // real platforms, shipped to production, still running
          </p>

          <div className="space-y-8">
            {projects.map((project, i) => (
              <motion.article
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="bg-primary/80 rounded-xl border border-border overflow-hidden hover:border-cyan-500/20 transition-all duration-500 group"
              >
                <div className={`h-1 bg-gradient-to-r ${project.gradient}`} />

                <div className="p-6 md:p-10">
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: project.accent }}
                        />
                        <h3 className="text-2xl md:text-3xl font-bold text-white group-hover:text-cyan-400 transition-colors">
                          {project.title}
                        </h3>
                      </div>
                      <p
                        className="font-mono text-sm ml-6"
                        style={{ color: project.accent }}
                      >
                        {project.subtitle}
                      </p>
                    </div>
                    <span
                      className="text-[11px] font-mono px-3 py-1 rounded-full border uppercase tracking-wider"
                      style={{
                        color: project.accent,
                        borderColor: `${project.accent}30`,
                        backgroundColor: `${project.accent}08`,
                      }}
                    >
                      {project.industry}
                    </span>
                  </div>

                  <div className="grid md:grid-cols-3 gap-6 mb-6">
                    <div>
                      <div className="text-[11px] font-mono text-slate-500 uppercase tracking-wider mb-2">
                        Problem
                      </div>
                      <p className="text-sm text-slate-300 leading-relaxed">
                        {project.problem}
                      </p>
                    </div>
                    <div>
                      <div className="text-[11px] font-mono text-slate-500 uppercase tracking-wider mb-2">
                        Solution
                      </div>
                      <p className="text-sm text-slate-300 leading-relaxed">
                        {project.solution}
                      </p>
                    </div>
                    <div>
                      <div
                        className="text-[11px] font-mono uppercase tracking-wider mb-2"
                        style={{ color: project.accent }}
                      >
                        Results
                      </div>
                      <ul className="space-y-2">
                        {project.results.map((r) => (
                          <li
                            key={r}
                            className="text-sm text-slate-300 leading-snug flex gap-2"
                          >
                            <span
                              className="mt-1 shrink-0 font-mono text-xs"
                              style={{ color: project.accent }}
                            >
                              →
                            </span>
                            {r}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-5 border-t border-border">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-3 py-1 text-xs font-mono rounded-md border"
                        style={{
                          color: project.accent,
                          borderColor: `${project.accent}25`,
                          backgroundColor: `${project.accent}08`,
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
