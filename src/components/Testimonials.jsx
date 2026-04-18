import { motion } from "framer-motion";
import { testimonials } from "../data/portfolioData";

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-surface relative">
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-3 mb-2">
            <span className="text-cyan-500 font-mono text-sm">06.</span>
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              What clients say
            </h2>
            <div className="hidden sm:block flex-1 h-px bg-gradient-to-r from-cyan-500/30 to-transparent ml-4" />
          </div>
          <p className="text-slate-500 font-mono text-sm mb-12 ml-10">
            // signed off, still on speaking terms
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.figure
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-primary/80 rounded-xl border border-border p-7 hover:border-cyan-500/20 transition-all duration-300 flex flex-col"
              >
                <div className="text-5xl font-serif text-cyan-500/30 leading-none mb-3">
                  "
                </div>
                <blockquote className="text-slate-300 leading-relaxed text-sm mb-6 flex-1">
                  {t.quote}
                </blockquote>
                <figcaption className="border-t border-border pt-4">
                  <div className="text-sm font-semibold text-white">
                    {t.name}
                  </div>
                  <div className="text-xs font-mono text-cyan-400/70 mt-0.5">
                    {t.role}
                  </div>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
