"use client";

import { SiPython, SiJavascript, SiTypescript, SiHtml5, SiCss, SiReact, SiNextdotjs, SiTailwindcss, SiNodedotjs, SiExpress, SiDjango, SiFastapi, SiMongodb, SiPostgresql, SiMysql, SiSqlite, SiGit, SiGithub, SiGithubactions, SiDocker, SiLinux } from "react-icons/si";
import { FaJava, FaAws } from "react-icons/fa";

export default function DashboardSkills() {
  const skillCategories = [
    {
      title: "Programming",
      icon: "💻",
      skills: [
        { name: "Python", icon: <SiPython className="text-[#3776AB]" /> },
        { name: "Java", icon: <FaJava className="text-[#5382a1]" /> },
        { name: "JavaScript", icon: <SiJavascript className="text-[#F7DF1E]" /> },
        { name: "TypeScript", icon: <SiTypescript className="text-[#3178C6]" /> },
        { name: "SQL", icon: <span className="text-gray-400 font-bold">SQL</span> },
        { name: "C++", icon: <span className="text-[#00599C] font-bold">C++</span> }
      ]
    },
    {
      title: "AI/ML & GenAI",
      icon: "🧠",
      skills: [
        { name: "Generative AI", icon: null },
        { name: "LLMs", icon: null },
        { name: "OpenAI API", icon: null },
        { name: "LangChain", icon: null },
        { name: "Hugging Face", icon: null },
        { name: "Prompt Engineering", icon: null },
        { name: "RAG", icon: null },
        { name: "Scikit-learn", icon: null },
        { name: "Pandas", icon: null },
        { name: "NumPy", icon: null }
      ]
    },
    {
      title: "Backend & APIs",
      icon: "⚙️",
      skills: [
        { name: "FastAPI", icon: <SiFastapi className="text-[#009688]" /> },
        { name: "Django", icon: <SiDjango className="text-[#092E20]" /> },
        { name: "Django REST Framework", icon: null },
        { name: "Node.js", icon: <SiNodedotjs className="text-[#339933]" /> },
        { name: "Express.js", icon: <SiExpress className="text-white" /> },
        { name: "REST APIs", icon: null },
        { name: "JWT Auth", icon: null }
      ]
    },
    {
      title: "Frontend",
      icon: "🎨",
      skills: [
        { name: "React.js", icon: <SiReact className="text-[#61DAFB]" /> },
        { name: "Next.js", icon: <SiNextdotjs className="text-white" /> },
        { name: "HTML5", icon: <SiHtml5 className="text-[#E34F26]" /> },
        { name: "CSS3", icon: <SiCss className="text-[#1572B6]" /> },
        { name: "Tailwind CSS", icon: <SiTailwindcss className="text-[#06B6D4]" /> }
      ]
    },
    {
      title: "Databases",
      icon: "🗄️",
      skills: [
        { name: "PostgreSQL", icon: <SiPostgresql className="text-[#4169E1]" /> },
        { name: "MongoDB", icon: <SiMongodb className="text-[#47A248]" /> },
        { name: "MySQL", icon: <SiMysql className="text-[#4479A1]" /> },
        { name: "SQLite", icon: <SiSqlite className="text-[#003B57]" /> }
      ]
    },
    {
      title: "Cloud & DevOps",
      icon: "☁️",
      skills: [
        { name: "Docker", icon: <SiDocker className="text-[#2496ED]" /> },
        { name: "Git", icon: <SiGit className="text-[#F05032]" /> },
        { name: "GitHub", icon: <SiGithub className="text-white" /> },
        { name: "GitHub Actions", icon: <SiGithubactions className="text-[#2088FF]" /> },
        { name: "Linux", icon: <SiLinux className="text-[#FCC624]" /> }
      ]
    },
    {
      title: "Practices",
      icon: "📚",
      skills: [
        { name: "Data Structures & Algorithms", icon: null },
        { name: "OOP", icon: null },
        { name: "DBMS", icon: null },
        { name: "Operating Systems", icon: null },
        { name: "Computer Networks", icon: null }
      ]
    },
    {
      title: "Soft Skills",
      icon: "🤝",
      skills: [
        { name: "Problem Solving", icon: null },
        { name: "Teamwork", icon: null },
        { name: "Communication", icon: null },
        { name: "Adaptability", icon: null },
        { name: "Leadership", icon: null },
        { name: "Time Management", icon: null }
      ]
    }
  ];

  return (
    <div id="skills" className="mt-12 bg-[#09090F] border border-white/5 rounded-2xl p-8 scroll-mt-24">
      <h3 className="flex items-center gap-2 text-white font-semibold mb-8">
        <span className="w-6 h-6 rounded-full bg-orange-500/20 flex items-center justify-center text-orange-400 text-sm">⚡</span> 
        Technical Skills
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {skillCategories.map((category) => (
          <div key={category.title} className="bg-white/5 border border-white/5 rounded-xl p-6 hover:border-orange-500/30 transition-colors group">
            <h4 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
              <span className="text-lg">{category.icon}</span> {category.title}
            </h4>
            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <div key={skill.name} className="flex items-center gap-1.5 bg-black/40 border border-white/10 rounded-lg px-3 py-1.5 text-xs text-gray-300 group-hover:border-white/20 transition-colors">
                  {skill.icon && <span className="mr-1">{skill.icon}</span>}
                  {skill.name}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
