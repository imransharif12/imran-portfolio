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
          {/* Section header */}
          <div className="flex items-center gap-3 mb-2">
            <span className="text-cyan-500 font-mono text-sm">04.</span>
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Featured Projects
            </h2>
            <div className="hidden sm:block flex-1 h-px bg-gradient-to-r from-cyan-500/30 to-transparent ml-4" />
          </div>
          <p className="text-slate-500 font-mono text-sm mb-12 ml-10">
            // production SaaS platforms I've architected and shipped
          </p>

          <div className="space-y-8">
            {projects.map((project, i) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-primary/80 rounded-xl border border-border overflow-hidden hover:border-cyan-500/20 transition-all duration-500 group"
              >
                {/* Project header bar */}
                <div className={`h-1 bg-gradient-to-r ${project.gradient}`} />

                <div className="p-6 md:p-8">
                  {/* Title row */}
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: project.accentColor }}
                        />
                        <h3 className="text-2xl font-bold text-white group-hover:text-cyan-400 transition-colors">
                          {project.title}
                        </h3>
                      </div>
                      <p
                        className="font-mono text-sm ml-6"
                        style={{ color: project.accentColor }}
                      >
                        {project.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-slate-400 text-sm mb-6 ml-6 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Features grid */}
                  <div className="grid sm:grid-cols-2 gap-3 mb-6 ml-6">
                    {project.features.map((f) => (
                      <div
                        key={f.label}
                        className="bg-surface rounded-lg p-4 border border-border hover:border-cyan-500/15 transition-colors"
                      >
                        <div className="flex items-center gap-2 mb-1.5">
                          <span className="text-cyan-500 font-mono text-xs">
                            &gt;
                          </span>
                          <span className="text-sm font-semibold text-white">
                            {f.label}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 leading-relaxed ml-4">
                          {f.desc}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Tech tags */}
                  <div className="flex flex-wrap gap-2 ml-6 pt-4 border-t border-border">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-3 py-1 text-xs font-mono rounded-md border"
                        style={{
                          color: project.accentColor,
                          borderColor: `${project.accentColor}25`,
                          backgroundColor: `${project.accentColor}08`,
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
