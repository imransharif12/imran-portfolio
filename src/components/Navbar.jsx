import { useState, useEffect } from "react";
import { Link } from "react-scroll";
import { HiMenuAlt3, HiX } from "react-icons/hi";

const navLinks = ["About", "Skills", "Experience", "Projects", "Education", "Contact"];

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
          ? "bg-[#0a0a0f]/80 backdrop-blur-xl border-b border-cyan-500/10"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link to="hero" smooth duration={500} className="cursor-pointer group flex items-center gap-2">
          <div className="relative">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white text-sm font-bold font-mono group-hover:shadow-lg group-hover:shadow-cyan-500/30 transition-all duration-300">
              IS
            </div>
            <div className="absolute -inset-0.5 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 opacity-0 group-hover:opacity-30 blur transition-opacity duration-300" />
          </div>
          <span className="text-sm font-mono text-cyan-400/80 hidden sm:block">
            imran.dev
          </span>
        </Link>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <li key={link}>
              <Link
                to={link.toLowerCase()}
                smooth
                offset={-80}
                duration={500}
                spy
                activeClass="!text-cyan-400 !bg-cyan-500/10"
                className="text-xs font-mono uppercase tracking-wider text-slate-400 hover:text-cyan-400 px-4 py-2 rounded-lg cursor-pointer transition-all duration-300 hover:bg-cyan-500/5"
              >
                {link}
              </Link>
            </li>
          ))}
          <li className="ml-2">
            <a
              href="mailto:imransharif.dev@gmail.com"
              className="text-xs font-mono uppercase tracking-wider text-primary bg-cyan-500 hover:bg-cyan-400 px-4 py-2 rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/25 font-semibold"
            >
              Hire Me
            </a>
          </li>
        </ul>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-2xl text-cyan-400"
          onClick={() => setOpen(!open)}
        >
          {open ? <HiX /> : <HiMenuAlt3 />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-[#0a0a0f]/95 backdrop-blur-xl border-t border-cyan-500/10">
          <ul className="flex flex-col py-4">
            {navLinks.map((link) => (
              <li key={link}>
                <Link
                  to={link.toLowerCase()}
                  smooth
                  offset={-80}
                  duration={500}
                  className="block px-6 py-3 text-sm font-mono text-slate-400 hover:text-cyan-400 hover:bg-cyan-500/5 cursor-pointer transition-colors uppercase tracking-wider"
                  onClick={() => setOpen(false)}
                >
                  {link}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}
