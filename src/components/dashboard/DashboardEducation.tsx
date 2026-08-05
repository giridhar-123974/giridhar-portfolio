"use client";

import { GraduationCap, Trophy } from "lucide-react";

export default function DashboardEducation() {
  return (
    <div id="education" className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6 scroll-mt-24">
      
      {/* Education Block */}
      <div className="bg-[#09090F] border border-white/5 rounded-2xl p-8">
        <h3 className="flex items-center gap-2 text-white font-semibold mb-8">
          <span className="w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 text-sm">🎓</span> 
          Education
        </h3>
        
        <div className="relative border-l border-white/10 ml-3 space-y-8">
          
          <div className="relative pl-6">
            <div className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.8)]" />
            <h4 className="text-base font-bold text-white leading-tight">B.Tech — Computer Science & Engineering</h4>
            <p className="text-sm font-medium text-blue-400 mt-1">Lovely Professional University · Punjab, India</p>
            <p className="text-xs text-gray-500 mt-2">Aug 2024 – Present</p>
          </div>
          
          <div className="relative pl-6">
            <div className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-gray-500" />
            <h4 className="text-base font-bold text-white leading-tight">Diploma — Computer Science Engineering</h4>
            <p className="text-sm font-medium text-gray-400 mt-1">Andhra Polytechnic · Kakinada, AP</p>
            <div className="flex items-center justify-between mt-2">
              <p className="text-xs text-gray-500">Apr 2021 – Mar 2024</p>
              <p className="text-xs font-semibold text-white bg-white/10 px-2 py-0.5 rounded">Score: 73.11%</p>
            </div>
          </div>
          
          <div className="relative pl-6">
            <div className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-gray-500" />
            <h4 className="text-base font-bold text-white leading-tight">Matriculation (10th Grade)</h4>
            <p className="text-sm font-medium text-gray-400 mt-1">Saibaba High School · Kadapa, AP</p>
            <div className="flex items-center justify-between mt-2">
              <p className="text-xs text-gray-500">Mar 2021</p>
              <p className="text-xs font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">Score: 98%</p>
            </div>
          </div>
          
        </div>
      </div>

      {/* Achievements Block */}
      <div className="bg-[#09090F] border border-white/5 rounded-2xl p-8">
        <h3 className="flex items-center gap-2 text-white font-semibold mb-8">
          <span className="w-6 h-6 rounded-full bg-yellow-500/20 flex items-center justify-center text-yellow-400 text-sm">🏆</span> 
          Achievements & Highlights
        </h3>
        
        <ul className="space-y-6 text-gray-400 text-sm leading-relaxed">
          <li className="flex gap-3">
            <Trophy className="w-5 h-5 text-yellow-500 shrink-0 mt-0.5" />
            <p>Completed a networking specialization from <strong>University of Colorado Boulder</strong> alongside individual courses from Google and IBM — building a deliberate, broad foundation in systems and networking beyond core coursework.</p>
          </li>
          <li className="flex gap-3">
            <Trophy className="w-5 h-5 text-yellow-500 shrink-0 mt-0.5" />
            <p>Completed <strong>4 AICTE-affiliated corporate internships</strong> (IBM, Microsoft, Shell, VOIS) spanning AI, cybersecurity, and data analytics, each involving structured mentorship and real project work.</p>
          </li>
          <li className="flex gap-3">
            <Trophy className="w-5 h-5 text-yellow-500 shrink-0 mt-0.5" />
            <p>Consistent pattern of converting new certifications and coursework directly into applied, shipped projects rather than treating them as standalone credentials.</p>
          </li>
        </ul>
      </div>

    </div>
  );
}
