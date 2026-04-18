import { useState, useEffect } from "react";
import { Link } from "react-scroll";
import { HiMenuAlt3, HiX } from "react-icons/hi";

const navLinks = [
  { id: "services", label: "Services" },
  { id: "projects", label: "Work" },
  { id: "skills", label: "Stack" },
  { id: "about", label: "About" },
  { id: "testimonials", label: "Clients" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#0a0a0f]/85 backdrop-blur-xl border-b border-cyan-500/10"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link
          to="hero"
          smooth
          duration={500}
          className="cursor-pointer group flex items-center gap-2"
        >
          <div className="relative">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white text-sm font-bold font-mono group-hover:shadow-lg group-hover:shadow-cyan-500/30 transition-all duration-300">
              IS
            </div>
            <div className="absolute -inset-0.5 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 opacity-0 group-hover:opacity-30 blur transition-opacity duration-300" />
          </div>
          <span className="text-sm font-mono text-cyan-400/80 hidden sm:block">
            imransharif.dev
          </span>
        </Link>

        <ul className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <li key={link.id}>
              <Link
                to={link.id}
                smooth
                offset={-80}
                duration={500}
                spy
                activeClass="!text-cyan-400 !bg-cyan-500/10"
                className="text-xs font-mono uppercase tracking-wider text-slate-400 hover:text-cyan-400 px-4 py-2 rounded-lg cursor-pointer transition-all duration-300 hover:bg-cyan-500/5"
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li className="ml-2">
            <Link
              to="contact"
              smooth
              offset={-80}
              duration={500}
              className="cursor-pointer text-xs font-mono uppercase tracking-wider text-[#0a0a0f] bg-cyan-500 hover:bg-cyan-400 px-5 py-2 rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/30 font-bold"
            >
              Hire Me
            </Link>
          </li>
        </ul>

        <button
          className="md:hidden text-2xl text-cyan-400"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <HiX /> : <HiMenuAlt3 />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-[#0a0a0f]/95 backdrop-blur-xl border-t border-cyan-500/10">
          <ul className="flex flex-col py-4">
            {navLinks.map((link) => (
              <li key={link.id}>
                <Link
                  to={link.id}
                  smooth
                  offset={-80}
                  duration={500}
                  className="block px-6 py-3 text-sm font-mono text-slate-400 hover:text-cyan-400 hover:bg-cyan-500/5 cursor-pointer transition-colors uppercase tracking-wider"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                to="contact"
                smooth
                offset={-80}
                duration={500}
                onClick={() => setOpen(false)}
                className="mx-6 mt-3 block text-center px-6 py-3 text-sm font-mono font-bold text-[#0a0a0f] bg-cyan-500 rounded-lg cursor-pointer uppercase tracking-wider"
              >
                Hire Me
              </Link>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}
