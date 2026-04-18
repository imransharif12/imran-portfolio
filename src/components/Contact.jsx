import { motion } from "framer-motion";
import {
  HiMail,
  HiPhone,
  HiLocationMarker,
  HiArrowRight,
  HiCheck,
} from "react-icons/hi";
import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { personalInfo } from "../data/portfolioData";

const contactCards = [
  {
    icon: <HiMail className="text-2xl" />,
    label: "Email",
    value: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
  },
  {
    icon: <HiPhone className="text-2xl" />,
    label: "Phone / WhatsApp",
    value: personalInfo.phone,
    href: `tel:${personalInfo.phone.replace(/[^+\d]/g, "")}`,
  },
  {
    icon: <HiLocationMarker className="text-2xl" />,
    label: "Based in",
    value: personalInfo.location,
    href: null,
  },
];

const guarantees = [
  "Reply within 24 hours — usually much sooner",
  "Fixed scope + fixed quote before any work begins",
  "First 30-minute discovery call is free",
  "30 days of post-launch support on every build",
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-24 bg-primary relative overflow-hidden"
    >
      <div className="absolute inset-0 grid-bg opacity-50" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-cyan-500/10 rounded-full blur-3xl" />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-3 mb-2">
            <span className="text-cyan-500 font-mono text-sm">07.</span>
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Let's build something worth shipping
            </h2>
            <div className="hidden sm:block flex-1 h-px bg-gradient-to-r from-cyan-500/30 to-transparent ml-4" />
          </div>
          <p className="text-slate-500 font-mono text-sm mb-12 ml-10">
            // book a free 30-min call
          </p>

          <div className="bg-surface rounded-2xl border border-cyan-500/20 overflow-hidden mb-10 animate-border-glow">
            <div className="p-8 md:p-12 text-center relative">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-green-500/20 bg-green-500/5 mb-6">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse-glow" />
                <span className="text-xs font-mono text-green-400 tracking-wider">
                  Booking Q2 projects now
                </span>
              </div>

              <h3 className="text-2xl md:text-4xl font-bold text-white mb-4 leading-tight">
                Have a project in mind?
                <br />
                <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                  Let's map it out together.
                </span>
              </h3>
              <p className="text-slate-400 max-w-xl mx-auto mb-8 leading-relaxed">
                Tell me about the problem you're solving and the timeline you're
                working with. You'll get a clear recommendation — even if that
                means pointing you elsewhere.
              </p>

              <div className="flex flex-wrap gap-3 justify-center mb-8">
                <a
                  href={`mailto:${personalInfo.email}?subject=New%20project%20enquiry`}
                  className="group inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-cyan-500 to-blue-600 text-[#0a0a0f] rounded-lg font-bold text-sm hover:shadow-xl hover:shadow-cyan-500/30 transition-all duration-300 hover:-translate-y-0.5"
                >
                  <HiMail className="text-lg" />
                  Email me
                  <HiArrowRight className="group-hover:translate-x-1 transition-transform" />
                </a>
                <a
                  href={`https://wa.me/${personalInfo.phone.replace(/[^\d]/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-8 py-3.5 border border-cyan-500/30 text-cyan-400 rounded-lg font-semibold text-sm hover:bg-cyan-500/10 hover:border-cyan-500/50 transition-all duration-300"
                >
                  <FaWhatsapp />
                  WhatsApp
                </a>
              </div>

              <div className="grid sm:grid-cols-2 gap-2.5 max-w-2xl mx-auto text-left">
                {guarantees.map((g) => (
                  <div key={g} className="flex gap-2 items-start">
                    <HiCheck className="text-cyan-400 mt-0.5 shrink-0" />
                    <span className="text-xs text-slate-300">{g}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            {contactCards.map((card, i) => {
              const Wrapper = card.href ? "a" : "div";
              return (
                <motion.div
                  key={card.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                >
                  <Wrapper
                    {...(card.href ? { href: card.href } : {})}
                    className="block bg-surface rounded-xl p-6 border border-border hover:border-cyan-500/20 transition-all duration-300 group text-center"
                  >
                    <div className="w-12 h-12 mx-auto rounded-xl bg-surface-light flex items-center justify-center text-cyan-400 mb-4 border border-border group-hover:border-cyan-500/30 transition-colors">
                      {card.icon}
                    </div>
                    <div className="text-xs font-mono text-slate-500 uppercase tracking-wider mb-1">
                      {card.label}
                    </div>
                    <div className="text-sm text-slate-300 font-mono group-hover:text-cyan-400 transition-colors break-all">
                      {card.value}
                    </div>
                  </Wrapper>
                </motion.div>
              );
            })}
          </div>

          <div className="flex justify-center gap-3 mt-10">
            {[
              { icon: <FaGithub />, label: "GitHub", href: "https://github.com/" },
              { icon: <FaLinkedin />, label: "LinkedIn", href: "https://linkedin.com/" },
              { icon: <HiMail />, label: "Email", href: `mailto:${personalInfo.email}` },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith("mailto:") ? undefined : "_blank"}
                rel="noopener noreferrer"
                title={s.label}
                aria-label={s.label}
                className="w-11 h-11 rounded-lg border border-border bg-surface flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-500/30 hover:bg-cyan-500/5 transition-all duration-300"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
