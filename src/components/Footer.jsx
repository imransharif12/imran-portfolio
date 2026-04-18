export default function Footer() {
  return (
    <footer className="bg-primary border-t border-border py-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Left */}
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-[10px] font-bold text-primary font-mono">
              IS
            </div>
            <span className="text-xs font-mono text-slate-500">
              Designed & Built by Imran Sharif
            </span>
          </div>

          {/* Center */}
          <div className="text-xs font-mono text-slate-600">
            &copy; {new Date().getFullYear()} &middot; All rights reserved
          </div>

          {/* Right */}
          <div className="flex items-center gap-2 text-xs font-mono text-slate-600">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse-glow" />
            <span>System Online</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
