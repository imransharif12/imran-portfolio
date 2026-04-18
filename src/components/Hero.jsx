import { motion } from "framer-motion";
import Typewriter from "typewriter-effect";
import { HiArrowRight } from "react-icons/hi";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { personalInfo } from "../data/portfolioData";
import ParticlesBg from "./ParticlesBg";

export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center relative overflow-hidden bg-primary pt-24"
    >
      <div className="absolute inset-0 grid-bg" />
      <ParticlesBg />

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cyan-500/5 rounded-full blur-3xl" />
      <div className="absolute top-20 right-20 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />

      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-500/20 bg-cyan-500/5 mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse-glow" />
            <span className="text-xs font-mono text-cyan-400 tracking-wider">
              {personalInfo.status} &middot; {personalInfo.responseTime}
            </span>
          </motion.div>

          <div className="text-sm font-mono text-cyan-500/60 mb-4">
            &gt; {personalInfo.name} — {personalInfo.location}
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-[1.05]">
            <span className="text-white">I build </span>
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              SaaS platforms
            </span>
            <span className="text-white"> and </span>
            <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">
              AI workflows
            </span>
            <span className="text-white"> that actually ship.</span>
          </h1>

          <div className="text-lg md:text-xl font-mono text-cyan-400/80 mb-6 h-8">
            <Typewriter
              options={{
                strings: personalInfo.titles,
                autoStart: true,
                loop: true,
                delay: 50,
                deleteSpeed: 30,
              }}
            />
          </div>

          <p className="text-base md:text-lg text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            {personalInfo.heroSub}
          </p>

          <div className="flex flex-wrap gap-4 justify-center mb-12">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-cyan-500 to-blue-600 text-[#0a0a0f] rounded-lg font-bold text-sm hover:shadow-xl hover:shadow-cyan-500/25 transition-all duration-300 hover:-translate-y-0.5"
            >
              Start a project
              <HiArrowRight className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-8 py-3.5 border border-cyan-500/30 text-cyan-400 rounded-lg font-semibold text-sm hover:bg-cyan-500/10 hover:border-cyan-500/50 transition-all duration-300"
            >
              See case studies
            </a>
          </div>

          <div className="flex gap-3 justify-center">
            {[
              { icon: <FaGithub />, label: "GitHub", href: "https://github.com/" },
              { icon: <FaLinkedin />, label: "LinkedIn", href: "https://linkedin.com/" },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-lg border border-slate-700/50 bg-surface flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-500/30 hover:bg-cyan-500/5 transition-all duration-300"
                title={s.label}
                aria-label={s.label}
              >
                {s.icon}
              </a>
            ))}
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-[10px] font-mono text-cyan-500/40 uppercase tracking-widest">
            Scroll
          </span>
          <div className="w-5 h-8 rounded-full border border-cyan-500/20 flex justify-center pt-1.5">
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1 h-2 bg-cyan-500/50 rounded-full"
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
