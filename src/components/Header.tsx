"use client";

import Link from "next/link";
import { Download } from "lucide-react";

export default function Header() {
  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Experience", href: "#experience" },
    { name: "Projects", href: "#projects" },
    { name: "Certifications", href: "#certifications" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-4 bg-black/60 backdrop-blur-md border-b border-white/5">
      {/* Brand */}
      <Link href="#home" className="text-white font-bold tracking-widest text-lg flex items-center gap-2">
        <span className="text-purple-500 font-black text-xl">Giridhar</span> Naik
      </Link>

      {/* Desktop Navigation */}
      <nav className="hidden md:flex items-center gap-8">
        {navLinks.map((link) => (
          <Link
            key={link.name}
            href={link.href}
            className="text-sm font-medium text-gray-400 hover:text-white transition-colors"
          >
            {link.name}
          </Link>
        ))}
      </nav>

      {/* Action Button */}
      <a 
        href="/resume.pdf" 
        download 
        className="hidden md:flex items-center gap-2 bg-purple-600 hover:bg-purple-500 text-white px-5 py-2 rounded-xl text-sm font-semibold transition-all shadow-[0_0_15px_rgba(168,85,247,0.4)]"
      >
        Resume <Download className="w-4 h-4" />
      </a>
    </header>
  );
}
