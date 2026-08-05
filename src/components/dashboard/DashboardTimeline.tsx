"use client";

import { ExternalLink } from "lucide-react";
import Link from "next/link";

export default function DashboardTimeline() {
  const experiences = [
    {
      id: 1,
      company: "VOIS | AICTE | Edunet Foundation",
      role: "Cybersecurity with Generative AI Intern",
      date: "Dec 2025 - Jan 2026",
      logo: "V",
      color: "from-red-500 to-red-600",
      description: "Gained hands-on exposure to cybersecurity fundamentals, computer networking (OSI Model, TCP/IP, DNS, HTTP/HTTPS, routing, firewalls), and network security. Applied Generative AI and LLM concepts, prompt engineering, and responsible AI practices to real security use cases. Practiced threat detection, vulnerability assessment, and cyber risk management fundamentals.",
      link: "https://drive.google.com/file/d/15VvXv1QeChQJzfbU7VDMZ-QiQPK3K2pH/view?usp=drive_link"
    },
    {
      id: 2,
      company: "Microsoft & Edunet Foundation (AICTE)",
      role: "AI Intern",
      date: "Apr 2025 - May 2025",
      logo: "M",
      color: "from-blue-500 to-blue-600",
      description: "Built and evaluated ML solutions in a guided corporate program, applying core AI/ML concepts to real tasks. Collaborated with mentors, incorporating feedback through iterative refinement.",
      link: "https://drive.google.com/file/d/1QIFn6HYi-9nFtiKa-ofgySSJIe4crIy5/view?usp=drive_link"
    },
    {
      id: 3,
      company: "Shell India Markets | AICTE | Edunet",
      role: "AI & Data Analytics Intern",
      date: "Apr 2025",
      logo: "S",
      color: "from-yellow-400 to-yellow-600",
      description: "Completed a 4-week virtual internship covering AI fundamentals, data analytics concepts, and sustainable/green technology use cases. Built Python data pipelines and applied problem-solving to industry-aligned projects.",
      link: "https://drive.google.com/file/d/1PMZrFGmVsw_kY4C4kIsYzFtmQdPtThFh/view?usp=drive_link"
    },
    {
      id: 4,
      company: "IBM SkillsBuild",
      role: "Applied AI Intern",
      date: "6 Weeks",
      logo: "I",
      color: "from-blue-700 to-blue-900",
      description: "Learned core AI concepts and applied them to design and build AI-based solutions for real-world problems. Strengthened critical thinking and technology-driven innovation skills.",
      link: "https://drive.google.com/file/d/1burxZcVimQilt_V_shs1AI70wq0_eKGf/view?usp=drive_link"
    }
  ];

  return (
    <div id="experience" className="mt-12 bg-[#09090F] border border-white/5 rounded-2xl p-8 scroll-mt-24">
      <h3 className="flex items-center gap-2 text-white font-semibold mb-10">
        <span className="w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 text-sm">💼</span> 
        Work Experience & Internships
      </h3>

      <div className="relative border-l border-white/10 ml-4 md:ml-6 space-y-10">
        {experiences.map((exp) => (
          <div key={exp.id} className="relative pl-8 md:pl-10 group">
            
            {/* Timeline Dot */}
            <div className={`absolute -left-[17px] top-1 w-8 h-8 rounded-full bg-gradient-to-br ${exp.color} flex items-center justify-center font-bold text-white text-sm shadow-lg ring-4 ring-[#09090F] group-hover:scale-110 transition-transform duration-300`}>
               {exp.logo}
            </div>
            
            <div className="bg-white/5 border border-white/5 rounded-xl p-6 hover:border-white/10 transition-colors">
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-2 mb-4">
                <div>
                  <h4 className="text-lg font-bold text-white flex items-center gap-2">
                    {exp.company}
                  </h4>
                  <p className="text-sm font-medium text-purple-400 mt-1">{exp.role}</p>
                </div>
                <div className="flex flex-col md:items-end gap-2 shrink-0 mt-2 md:mt-0">
                  <div className="inline-block bg-white/10 rounded-full px-3 py-1 text-xs text-gray-300 w-max">
                    {exp.date}
                  </div>
                  {exp.link && (
                    <Link href={exp.link} target="_blank" className="flex items-center gap-1.5 text-xs font-medium text-purple-400 hover:text-purple-300 transition-colors bg-purple-500/10 hover:bg-purple-500/20 px-3 py-1.5 rounded-full w-max mt-2">
                      <ExternalLink className="w-3.5 h-3.5" /> View Certificate
                    </Link>
                  )}
                </div>
              </div>
              
              <ul className="text-gray-400 text-sm leading-relaxed space-y-2 list-disc list-outside ml-4 mt-4">
                {exp.description.split('. ').filter(item => item.trim() !== '').map((sentence, i) => (
                  <li key={i}>{sentence.trim() + (sentence.endsWith('.') ? '' : '.')}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
