import { motion } from "framer-motion";
import { HiLocationMarker, HiMail, HiPhone, HiTerminal } from "react-icons/hi";
import { personalInfo } from "../data/portfolioData";

const stats = [
  { value: "4+", label: "Years Building", icon: ">" },
  { value: "5+", label: "SaaS Platforms", icon: "#" },
  { value: "15+", label: "Technologies", icon: "$" },
  { value: "5+", label: "Payment Integrations", icon: "&" },
];

const codeSnippet = `const developer = {
  name: "Imran Sharif",
  role: "Senior Full Stack Dev",
  experience: "4+ years",
  ecosystems: ["PHP", "JavaScript"],
  passion: "Building SaaS that scales",
  status: "Ready to ship 🚀"
};`;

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
          {/* Section header */}
          <div className="flex items-center gap-3 mb-2">
            <span className="text-cyan-500 font-mono text-sm">01.</span>
            <h2 className="text-3xl md:text-4xl font-bold text-white">About Me</h2>
            <div className="hidden sm:block flex-1 h-px bg-gradient-to-r from-cyan-500/30 to-transparent ml-4" />
          </div>
          <p className="text-slate-500 font-mono text-sm mb-12 ml-10">
            // who_am_i.js
          </p>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left - Info */}
            <div>
              <p className="text-lg text-slate-300 leading-relaxed mb-6">
                I'm a Senior Full Stack Developer who specializes in building production-grade
                SaaS platforms. With expertise spanning both{" "}
                <span className="text-cyan-400">PHP</span> and{" "}
                <span className="text-cyan-400">JavaScript</span> ecosystems, I architect and
                deliver scalable solutions that power real businesses.
              </p>
              <p className="text-slate-400 leading-relaxed mb-8">
                From NDIS healthcare platforms to AI career intelligence tools, loyalty
                marketplaces to gift card commerce - I turn complex business requirements into
                clean, maintainable software with modern development practices.
              </p>

              {/* Contact cards */}
              <div className="space-y-3">
                {[
                  { icon: <HiLocationMarker />, text: personalInfo.location },
                  {
                    icon: <HiMail />,
                    text: personalInfo.email,
                    href: `mailto:${personalInfo.email}`,
                  },
                  { icon: <HiPhone />, text: personalInfo.phone },
                ].map((item) => (
                  <div
                    key={item.text}
                    className="flex items-center gap-3 text-slate-400 group"
                  >
                    <span className="text-cyan-500 text-lg group-hover:text-cyan-400 transition-colors">
                      {item.icon}
                    </span>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="hover:text-cyan-400 transition-colors font-mono text-sm"
                      >
                        {item.text}
                      </a>
                    ) : (
                      <span className="font-mono text-sm">{item.text}</span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Right - Code block */}
            <div className="relative">
              <div className="bg-surface rounded-xl border border-border overflow-hidden glow-border">
                {/* Terminal header */}
                <div className="flex items-center gap-2 px-4 py-3 bg-surface-light border-b border-border">
                  <div className="flex gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-red-500/80" />
                    <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <span className="w-3 h-3 rounded-full bg-green-500/80" />
                  </div>
                  <span className="text-xs font-mono text-slate-500 ml-2">
                    about.js
                  </span>
                </div>
                <pre className="p-5 text-sm font-mono overflow-x-auto">
                  <code>
                    {codeSnippet.split("\n").map((line, i) => (
                      <div key={i} className="flex">
                        <span className="text-slate-600 w-6 shrink-0 select-none text-right mr-4">
                          {i + 1}
                        </span>
                        <span
                          className="text-slate-300"
                          dangerouslySetInnerHTML={{
                            __html: line
                              .replace(
                                /(".*?")/g,
                                '<span class="text-green-400">$1</span>'
                              )
                              .replace(
                                /\b(const|let|var)\b/g,
                                '<span class="text-purple-400">$1</span>'
                              )
                              .replace(
                                /(\w+):/g,
                                '<span class="text-cyan-400">$1</span>:'
                              ),
                          }}
                        />
                      </div>
                    ))}
                  </code>
                </pre>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="bg-surface rounded-xl p-6 border border-border hover:border-cyan-500/20 transition-all duration-300 group hover:glow-border text-center"
              >
                <div className="text-xs font-mono text-cyan-500/50 mb-2">
                  {stat.icon}
                </div>
                <div className="text-3xl md:text-4xl font-bold text-white group-hover:text-cyan-400 transition-colors">
                  {stat.value}
                </div>
                <div className="text-xs text-slate-500 mt-1 font-mono uppercase tracking-wider">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
