"use client";

import { Home, Briefcase, Code, User } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function BottomNav() {
  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
      <nav className="flex items-center gap-2 px-4 py-2 bg-[#0F0F1A]/90 backdrop-blur-md border border-white/10 rounded-full shadow-2xl">
        <NavItem href="#home" icon={<Home className="w-5 h-5" />} label="Home" active />
        <NavItem href="#projects" icon={<Code className="w-5 h-5" />} label="Projects" />
        <NavItem href="#experience" icon={<Briefcase className="w-5 h-5" />} label="Experience" />
        <NavItem href="#about" icon={<User className="w-5 h-5" />} label="About" />
      </nav>
    </div>
  );
}

function NavItem({ href, icon, label, active = false }: { href: string; icon: React.ReactNode; label: string; active?: boolean }) {
  return (
    <Link href={href} className={`flex flex-col items-center justify-center w-16 h-14 rounded-2xl transition-all duration-300 ${active ? 'bg-gradient-to-b from-blue-600/30 to-purple-600/30 text-white' : 'text-gray-500 hover:text-white hover:bg-white/5'}`}>
      {icon}
      <span className="text-[10px] font-medium mt-1">{label}</span>
    </Link>
  );
}
