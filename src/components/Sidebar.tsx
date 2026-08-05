"use client";

import { Home, User, Code2, Briefcase, Folder, Award, Mail } from "lucide-react";
import { FiGithub, FiLinkedin } from "react-icons/fi";
import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 bottom-0 w-20 bg-[#06060A] border-r border-white/5 flex flex-col items-center py-8 z-50 overflow-y-auto hidden md:flex custom-scrollbar">
      {/* Logo */}
      <Link href="#home" className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center font-bold text-white mb-12 shadow-lg shadow-purple-500/20">
        GN
      </Link>

      {/* Main Navigation */}
      <nav className="flex flex-col gap-6 flex-1 w-full items-center">
        <NavItem href="#home" icon={<Home />} active />
        <NavItem href="#about" icon={<User />} />
        <NavItem href="#skills" icon={<Code2 />} />
        <NavItem href="#experience" icon={<Briefcase />} />
        <NavItem href="#projects" icon={<Folder />} />
        <NavItem href="#certifications" icon={<Award />} />
        <NavItem href="#contact" icon={<Mail />} />
      </nav>

      {/* Social Navigation */}
      <div className="flex flex-col gap-6 mt-8">
        <SocialItem icon={<FiGithub />} href="https://github.com/giridhar-123974" />
        <SocialItem icon={<FiLinkedin />} href="https://linkedin.com/in/giridharnaikbukke" />
        <SocialItem icon={<Mail />} href="mailto:bukkegiridharnaik@gmail.com" />
      </div>
    </aside>
  );
}

function NavItem({ icon, href, active = false }: { icon: React.ReactNode, href: string, active?: boolean }) {
  return (
    <Link href={href} className={`p-3 rounded-xl transition-all duration-300 ${active ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30 shadow-[0_0_15px_rgba(168,85,247,0.3)]' : 'text-gray-500 hover:text-white hover:bg-white/5'}`}>
      <div className="w-5 h-5 [&>svg]:w-full [&>svg]:h-full">
        {icon}
      </div>
    </Link>
  );
}

function SocialItem({ icon, href }: { icon: React.ReactNode, href: string }) {
  return (
    <Link href={href} target="_blank" className="text-gray-500 hover:text-white transition-colors">
      <div className="w-5 h-5 [&>svg]:w-full [&>svg]:h-full">
        {icon}
      </div>
    </Link>
  );
}
