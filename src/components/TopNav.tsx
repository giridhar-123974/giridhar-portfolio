"use client";

import Link from "next/link";
import { Sparkles } from "lucide-react";

export default function TopNav() {
  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-[#06060A]/80 backdrop-blur-md border-b border-white/5 flex items-start justify-between px-8 py-6">
      
      {/* Left Branding */}
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-purple-400 bg-purple-900/20 border border-purple-500/30 px-3 py-1 rounded-full w-max shadow-[0_0_15px_rgba(168,85,247,0.3)]">
          <Sparkles className="w-3.5 h-3.5" /> Ready to Innovate
        </div>
        <div className="text-xl md:text-2xl font-extrabold tracking-wider text-white mt-1">
          BUKKE GIRIDHAR NAIK
        </div>
      </div>

      {/* Right Navigation */}
      <nav className="hidden md:flex items-center gap-8 text-[15px] font-medium pt-2 pr-4">
        <NavLink label="Home" href="#home" active />
        <NavLink label="About" href="#about" />
        <NavLink label="Projects" href="#projects" />
        <NavLink label="Contact" href="#contact" />
      </nav>

    </header>
  );
}

function NavLink({ label, href, active = false }: { label: string, href: string, active?: boolean }) {
  return (
    <Link href={href} className="relative group cursor-pointer pb-1">
      <span className={`transition-colors ${active ? 'text-white' : 'text-gray-300 hover:text-white'}`}>
        {label}
      </span>
      {active && (
        <div className="absolute bottom-0 left-0 w-full h-[2px] bg-purple-500 shadow-[0_0_8px_rgba(168,85,247,0.8)]" />
      )}
      {!active && (
        <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-purple-500 transition-all duration-300 group-hover:w-full" />
      )}
    </Link>
  );
}
