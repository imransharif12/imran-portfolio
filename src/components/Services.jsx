import { motion } from "framer-motion";
import { HiCheck, HiArrowRight } from "react-icons/hi";
import { services } from "../data/portfolioData";

export default function Services() {
  return (
    <section id="services" className="py-24 bg-primary relative">
      <div className="absolute inset-0 grid-bg opacity-50" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-3 mb-2">
            <span className="text-cyan-500 font-mono text-sm">01.</span>
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              What I build for clients
            </h2>
            <div className="hidden sm:block flex-1 h-px bg-gradient-to-r from-cyan-500/30 to-transparent ml-4" />
          </div>
          <p className="text-slate-500 font-mono text-sm mb-12 ml-10">
            // three focused services, each delivered end-to-end
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group relative bg-surface rounded-xl border border-border overflow-hidden hover:border-cyan-500/20 transition-all duration-500 flex flex-col"
              >
                <div className={`h-1 bg-gradient-to-r ${service.gradient}`} />

                <div className="p-7 flex-1 flex flex-col">
                  <div
                    className="w-12 h-12 rounded-xl mb-5 flex items-center justify-center font-mono text-lg font-bold border"
                    style={{
                      color: service.accent,
                      borderColor: `${service.accent}30`,
                      backgroundColor: `${service.accent}10`,
                    }}
                  >
                    0{i + 1}
                  </div>

                  <h3 className="text-xl font-bold text-white mb-1 group-hover:text-cyan-400 transition-colors">
                    {service.title}
                  </h3>
                  <p
                    className="text-sm font-mono mb-4"
                    style={{ color: service.accent }}
                  >
                    {service.tagline}
                  </p>

                  <p className="text-sm text-slate-400 leading-relaxed mb-5">
                    {service.description}
                  </p>

                  <div className="space-y-2.5 mb-6 flex-1">
                    {service.outcomes.map((o) => (
                      <div key={o} className="flex gap-2.5 items-start">
                        <HiCheck
                          className="shrink-0 mt-0.5"
                          style={{ color: service.accent }}
                        />
                        <span className="text-sm text-slate-300 leading-snug">
                          {o}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-5 border-t border-border">
                    {service.stack.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 text-[11px] font-mono rounded border"
                        style={{
                          color: service.accent,
                          borderColor: `${service.accent}25`,
                          backgroundColor: `${service.accent}08`,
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

          <div className="mt-12 text-center">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 px-8 py-3.5 border border-cyan-500/30 text-cyan-400 rounded-lg font-semibold text-sm hover:bg-cyan-500/10 hover:border-cyan-500/50 transition-all duration-300"
            >
              Not sure which fits? Let's talk.
              <HiArrowRight className="group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
