"use client";

import Link from "next/link";
import { SiPython, SiNextdotjs, SiDjango, SiReact, SiGithub } from "react-icons/si";

export default function DashboardProjects() {
  const projects = [
    {
      title: "AI-Powered Resume Screening System",
      description: "Enterprise AI recruitment platform that automates resume parsing, semantic candidate matching, AI-powered ranking, and interview scheduling.",
      icon: <SiNextdotjs className="w-10 h-10 text-white opacity-80" />,
      tags: ["Next.js", "FastAPI", "Node.js", "LangChain", "OpenAI", "PostgreSQL", "MongoDB"],
      link: "https://github.com/giridhar-123974/Resume-Screening-System"
    },
    {
      title: "NexusRAG",
      description: "Enterprise-grade Retrieval-Augmented Generation (RAG) platform featuring hybrid search, knowledge graphs, agentic AI, semantic document retrieval, and citation-based intelligent chat with multi-LLM support.",
      icon: <SiPython className="w-10 h-10 text-blue-400 opacity-80" />,
      tags: ["Python", "FastAPI", "React", "ChromaDB", "Gemini", "Ollama", "LightRAG", "Docker"],
      link: "https://github.com/giridhar-123974/NexusRAG"
    },
    {
      title: "LancerFlow",
      description: "AI-powered freelancer management platform for client management, project tracking, invoicing, Kanban workflows, analytics, and intelligent business insights.",
      icon: <SiDjango className="w-10 h-10 text-emerald-500 opacity-80" />,
      tags: ["Django", "Django REST Framework", "PostgreSQL", "Tailwind CSS", "OpenAI API"],
      link: "https://github.com/giridhar-123974/freelancer-dashboard"
    },
    {
      title: "Smart Health Risk Predictor",
      description: "Production-ready AI healthcare platform that predicts disease risks using machine learning models, interactive dashboards, secure authentication, and Dockerized deployment.",
      icon: <SiReact className="w-10 h-10 text-cyan-400 opacity-80" />,
      tags: ["React", "FastAPI", "Scikit-learn", "MongoDB", "Docker"],
      link: "https://github.com/giridhar-123974/Smart-Health-Risk-Predictor"
    }
  ];

  return (
    <div id="projects" className="mt-12 bg-[#09090F] border border-white/5 rounded-2xl p-8 scroll-mt-24">
      <div className="flex items-center justify-between mb-8">
         <h3 className="flex items-center gap-2 text-white font-semibold">
           <span className="w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 text-sm">📁</span> 
           Projects
         </h3>
         <Link href="https://github.com/giridhar-123974" target="_blank" className="text-sm text-purple-400 hover:text-purple-300 transition-colors font-medium flex items-center gap-2">
           <SiGithub /> View GitHub
         </Link>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
         {projects.map((proj, idx) => (
           <div key={idx} className="bg-white/5 border border-white/5 rounded-xl p-6 hover:border-purple-500/30 transition-all flex flex-col group">
              <div className="w-16 h-16 rounded-xl bg-black/50 flex items-center justify-center shrink-0 border border-white/10 mb-6 group-hover:scale-110 transition-transform">
                 {proj.icon}
              </div>
              <h4 className="text-lg font-bold text-white mb-2">{proj.title}</h4>
              <p className="text-sm text-gray-400 leading-relaxed mb-6 flex-1">{proj.description}</p>
              
              <div className="flex flex-wrap gap-2 mt-auto mb-6">
                {proj.tags.map(tag => (
                  <span key={tag} className="text-[10px] font-medium px-2.5 py-1 rounded-md bg-white/10 text-gray-300">
                    {tag}
                  </span>
                ))}
              </div>
              
              <div className="pt-4 border-t border-white/10">
                <Link href={proj.link} target="_blank" className="flex items-center gap-2 text-sm text-purple-400 hover:text-purple-300 transition-colors w-max font-medium">
                  <SiGithub className="w-4 h-4" /> View Source Code
                </Link>
              </div>
           </div>
         ))}
      </div>
    </div>
  );
}
