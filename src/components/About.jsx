import { motion } from "framer-motion";
import { HiLocationMarker, HiMail, HiClock } from "react-icons/hi";
import { personalInfo, processSteps } from "../data/portfolioData";

export default function About() {
  return (
    <section id="about" className="py-24 bg-primary relative">
      <div className="absolute inset-0 grid-bg opacity-50" />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-3 mb-2">
            <span className="text-cyan-500 font-mono text-sm">05.</span>
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Who you'd be working with
            </h2>
            <div className="hidden sm:block flex-1 h-px bg-gradient-to-r from-cyan-500/30 to-transparent ml-4" />
          </div>
          <p className="text-slate-500 font-mono text-sm mb-12 ml-10">
            // short version — no filler
          </p>

          <div className="grid lg:grid-cols-5 gap-10 items-start">
            <div className="lg:col-span-3">
              <p className="text-lg text-slate-300 leading-relaxed mb-6">
                {personalInfo.shortBio}
              </p>
              <p className="text-slate-400 leading-relaxed mb-8">
                I work best with founders who know their users, operators who
                need internal tools that don't suck, and agencies who need a
                reliable engineer on retainer. If the problem is interesting and
                the scope is honest, I'm in.
              </p>

              <div className="flex flex-wrap gap-3">
                {[
                  { icon: <HiLocationMarker />, text: personalInfo.location },
                  { icon: <HiClock />, text: personalInfo.responseTime },
                  {
                    icon: <HiMail />,
                    text: personalInfo.email,
                    href: `mailto:${personalInfo.email}`,
                  },
                ].map((item) => {
                  const content = (
                    <>
                      <span className="text-cyan-400">{item.icon}</span>
                      <span className="font-mono text-xs">{item.text}</span>
                    </>
                  );
                  return item.href ? (
                    <a
                      key={item.text}
                      href={item.href}
                      className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-surface border border-border hover:border-cyan-500/30 text-slate-300 hover:text-cyan-400 transition-colors"
                    >
                      {content}
                    </a>
                  ) : (
                    <div
                      key={item.text}
                      className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-surface border border-border text-slate-300"
                    >
                      {content}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-2">
              <div className="text-xs font-mono text-cyan-400/70 uppercase tracking-widest mb-4">
                How working together looks
              </div>
              <div className="space-y-3">
                {processSteps.map((s) => (
                  <div
                    key={s.step}
                    className="bg-surface rounded-lg border border-border p-4 hover:border-cyan-500/20 transition-colors"
                  >
                    <div className="flex items-center gap-3 mb-1">
                      <span className="text-cyan-400 font-mono text-xs font-bold">
                        {s.step}
                      </span>
                      <span className="text-sm font-semibold text-white">
                        {s.title}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed ml-9">
                      {s.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
