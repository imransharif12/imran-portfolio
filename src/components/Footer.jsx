import { Link } from "react-scroll";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { HiMail } from "react-icons/hi";
import { personalInfo } from "../data/portfolioData";

const footerLinks = [
  { id: "services", label: "Services" },
  { id: "projects", label: "Work" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="bg-primary border-t border-border pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-10 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-md bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-xs font-bold text-[#0a0a0f] font-mono">
                IS
              </div>
              <span className="text-sm font-mono text-slate-300">
                Imran Sharif
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
              Full stack developer and AI automation engineer. Helping founders
              ship the product they actually need.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-mono text-cyan-400/70 uppercase tracking-widest mb-4">
              Navigate
            </h3>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.id}>
                  <Link
                    to={link.id}
                    smooth
                    offset={-80}
                    duration={500}
                    className="text-sm text-slate-400 hover:text-cyan-400 cursor-pointer transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-mono text-cyan-400/70 uppercase tracking-widest mb-4">
              Get in touch
            </h3>
            <ul className="space-y-2 mb-4">
              <li>
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="text-sm text-slate-400 hover:text-cyan-400 font-mono transition-colors break-all"
                >
                  {personalInfo.email}
                </a>
              </li>
              <li>
                <span className="text-sm text-slate-400 font-mono">
                  {personalInfo.phone}
                </span>
              </li>
            </ul>
            <div className="flex gap-2">
              {[
                { icon: <FaGithub />, href: "https://github.com/", label: "GitHub" },
                { icon: <FaLinkedin />, href: "https://linkedin.com/", label: "LinkedIn" },
                { icon: <HiMail />, href: `mailto:${personalInfo.email}`, label: "Email" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-9 h-9 rounded-md border border-border bg-surface flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-500/30 transition-colors"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-border flex flex-col md:flex-row items-center justify-between gap-3">
          <div className="text-xs font-mono text-slate-500">
            &copy; {new Date().getFullYear()} Imran Sharif &middot; Built with
            React &amp; Tailwind
          </div>
          <div className="flex items-center gap-2 text-xs font-mono text-slate-500">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse-glow" />
            <span>Available for new projects</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
