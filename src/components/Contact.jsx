import { motion } from "framer-motion";
import { HiMail, HiPhone, HiLocationMarker, HiArrowRight } from "react-icons/hi";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { personalInfo } from "../data/portfolioData";

const contactCards = [
  {
    icon: <HiMail className="text-2xl" />,
    label: "Email",
    value: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
    color: "cyan",
  },
  {
    icon: <HiPhone className="text-2xl" />,
    label: "Phone",
    value: personalInfo.phone,
    href: `tel:${personalInfo.phone}`,
    color: "purple",
  },
  {
    icon: <HiLocationMarker className="text-2xl" />,
    label: "Location",
    value: personalInfo.location,
    href: null,
    color: "emerald",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-surface relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-30" />
      {/* Glow effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-cyan-500/5 rounded-full blur-3xl" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          {/* Section header */}
          <div className="flex items-center gap-3 mb-2">
            <span className="text-cyan-500 font-mono text-sm">06.</span>
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Get In Touch
            </h2>
            <div className="hidden sm:block flex-1 h-px bg-gradient-to-r from-cyan-500/30 to-transparent ml-4" />
          </div>
          <p className="text-slate-500 font-mono text-sm mb-6 ml-10">
            // let's build something together
          </p>

          {/* Big CTA */}
          <div className="text-center my-16">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <p className="text-lg text-slate-400 max-w-xl mx-auto mb-8 leading-relaxed">
                I'm currently open to new opportunities. Whether you have a question, a project idea, or just want to say hi - my inbox is always open.
              </p>

              <a
                href={`mailto:${personalInfo.email}`}
                className="group inline-flex items-center gap-3 px-10 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-primary rounded-lg font-bold text-base hover:shadow-xl hover:shadow-cyan-500/25 transition-all duration-300 hover:-translate-y-0.5"
              >
                <HiMail className="text-xl" />
                Say Hello
                <HiArrowRight className="group-hover:translate-x-1 transition-transform" />
              </a>
            </motion.div>
          </div>

          {/* Contact cards */}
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
                    className="block bg-primary/80 rounded-xl p-6 border border-border hover:border-cyan-500/20 transition-all duration-300 group hover:glow-border text-center"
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

          {/* Socials */}
          <div className="flex justify-center gap-3 mt-12">
            {[
              { icon: <FaGithub className="text-lg" />, label: "GitHub", href: "#" },
              { icon: <FaLinkedin className="text-lg" />, label: "LinkedIn", href: "#" },
              { icon: <HiMail className="text-lg" />, label: "Email", href: `mailto:${personalInfo.email}` },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                title={s.label}
                className="w-11 h-11 rounded-lg border border-border bg-primary flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-500/30 hover:bg-cyan-500/5 transition-all duration-300"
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
