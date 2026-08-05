"use client";

import { MapPin, Download, ExternalLink } from "lucide-react";
import Link from "next/link";
import { SiPython, SiFastapi, SiReact, SiJavascript, SiTypescript, SiNextdotjs } from "react-icons/si";

export default function DashboardGrid() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
      
      {/* 1. Featured Projects Bento Box */}
      <div id="projects-grid" className="bg-[#09090F] border border-white/5 rounded-2xl p-6 scroll-mt-24 flex flex-col">
        <div className="flex items-center justify-between mb-4">
           <h3 className="flex items-center gap-2 text-white font-semibold">
             <span className="w-5 h-5 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 text-xs">📁</span> 
             Featured Projects
           </h3>
           <Link href="#projects" className="text-xs text-gray-500 hover:text-white transition-colors">View All</Link>
        </div>
        
        <div className="flex-1 grid grid-cols-1 gap-4">
           
           {/* Project 1 */}
           <Link href="https://github.com/giridhar-123974/Resume-Screening-System" target="_blank" className="bg-black/40 border border-white/5 rounded-xl p-4 flex gap-4 hover:border-purple-500/30 transition-colors group">
              <div className="w-16 h-16 rounded-lg bg-white/5 flex items-center justify-center shrink-0 border border-white/5 group-hover:scale-105 transition-transform">
                 <SiNextdotjs className="w-8 h-8 text-white opacity-50 group-hover:opacity-100" />
              </div>
              <div className="flex flex-col justify-between">
                <h4 className="text-sm font-semibold text-white group-hover:text-purple-400 transition-colors">AI-Powered Resume Screening</h4>
                <p className="text-[10px] text-gray-500 line-clamp-2 mt-1">Enterprise AI recruitment platform that automates resume parsing and matching.</p>
                <div className="flex gap-2 mt-2">
                  <span className="text-[9px] px-2 py-0.5 rounded bg-purple-500/20 text-purple-400">Next.js</span>
                  <span className="text-[9px] px-2 py-0.5 rounded bg-blue-500/20 text-blue-400">FastAPI</span>
                </div>
              </div>
           </Link>

           {/* Project 2 */}
           <Link href="https://github.com/giridhar-123974/NexusRAG" target="_blank" className="bg-black/40 border border-white/5 rounded-xl p-4 flex gap-4 hover:border-purple-500/30 transition-colors group">
              <div className="w-16 h-16 rounded-lg bg-white/5 flex items-center justify-center shrink-0 border border-white/5 group-hover:scale-105 transition-transform">
                 <SiPython className="w-8 h-8 text-blue-400 opacity-50 group-hover:opacity-100" />
              </div>
              <div className="flex flex-col justify-between">
                <h4 className="text-sm font-semibold text-white group-hover:text-purple-400 transition-colors">NexusRAG</h4>
                <p className="text-[10px] text-gray-500 line-clamp-2 mt-1">Enterprise-grade RAG platform featuring hybrid search and agentic AI.</p>
                <div className="flex gap-2 mt-2">
                  <span className="text-[9px] px-2 py-0.5 rounded bg-yellow-500/20 text-yellow-400">Python</span>
                  <span className="text-[9px] px-2 py-0.5 rounded bg-green-500/20 text-green-400">ChromaDB</span>
                </div>
              </div>
           </Link>

        </div>
      </div>

      {/* 2. GitHub Stats Bento Box */}
      <div className="bg-[#09090F] border border-white/5 rounded-2xl p-6 flex flex-col">
        <h3 className="flex items-center gap-2 text-white font-semibold mb-6">
          <span className="w-5 h-5 rounded-full bg-gray-500/20 flex items-center justify-center text-gray-400 text-xs">🐙</span> 
          GitHub Stats
        </h3>
        
        <div className="flex items-start justify-between mb-6">
          <div className="grid grid-cols-2 gap-y-4 gap-x-2 flex-1">
            <div>
              <p className="text-[9px] text-gray-500 uppercase tracking-wider">Total Contributions</p>
              <p className="text-lg font-bold text-purple-400">650+</p>
            </div>
            <div>
              <p className="text-[9px] text-gray-500 uppercase tracking-wider">Current Streak</p>
              <p className="text-lg font-bold text-emerald-400">45 days</p>
            </div>
            <div>
              <p className="text-[9px] text-gray-500 uppercase tracking-wider">Repositories</p>
              <p className="text-lg font-bold text-purple-400">25+</p>
            </div>
            <div>
              <p className="text-[9px] text-gray-500 uppercase tracking-wider">Total Stars</p>
              <p className="text-lg font-bold text-yellow-400">120+</p>
            </div>
          </div>
          
          {/* Circular Chart */}
          <div className="relative w-16 h-16 shrink-0 rounded-full border-[4px] border-purple-500/20 flex items-center justify-center ml-2">
             <div className="absolute inset-0 rounded-full border-[4px] border-purple-500 border-l-transparent border-b-transparent transform rotate-45" />
             <div className="text-center flex flex-col items-center justify-center">
               <p className="text-sm font-bold text-white leading-none">85%</p>
             </div>
          </div>
        </div>

        <div className="mt-auto border-t border-white/10 pt-4">
          <h4 className="text-xs font-semibold text-white mb-3">Top Languages</h4>
          <div className="space-y-2">
            <LanguageBar name="Python" percent={52} color="bg-emerald-500" />
            <LanguageBar name="JavaScript" percent={23} color="bg-yellow-500" />
            <LanguageBar name="TypeScript" percent={12} color="bg-blue-500" />
            <LanguageBar name="Java" percent={8} color="bg-orange-500" />
          </div>
        </div>
      </div>
    </div>
  );
}

function LanguageBar({ name, percent, color }: { name: string, percent: number, color: string }) {
  return (
    <div className="flex items-center gap-2 text-xs">
      <span className="w-20 text-gray-400">{name}</span>
      <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden">
        <div className={`h-full ${color}`} style={{ width: `${percent}%` }} />
      </div>
      <span className="w-8 text-right text-gray-500">{percent}%</span>
    </div>
  );
}
