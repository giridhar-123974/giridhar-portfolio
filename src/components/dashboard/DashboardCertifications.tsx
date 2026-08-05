"use client";

import { Award, ExternalLink } from "lucide-react";
import Link from "next/link";

export default function DashboardCertifications() {
  const certifications = [
    { 
      title: "Oracle Data Platform 2025 Certified Foundations Associate", 
      issuer: "Oracle University",
      iconColor: "text-red-400",
      iconBg: "bg-red-500/20 hover:border-red-500/50",
      link: "https://drive.google.com/file/d/104Hyohq8nE26sDk5AhP4P-W58pGFO2kc/view?usp=drive_link"
    },
    { 
      title: "Oracle Cloud Infrastructure (OCI) 2025 Certified AI Foundations Associate", 
      issuer: "Oracle University",
      iconColor: "text-red-400",
      iconBg: "bg-red-500/20 hover:border-red-500/50",
      link: "https://drive.google.com/file/d/1C_7vGVrUR5uqf1Z4iGyoSuycuEeFHB4R/view?usp=drive_link"
    },
    { 
      title: "The Bits and Bytes of Computer Networking", 
      issuer: "Google (Coursera)",
      iconColor: "text-blue-400",
      iconBg: "bg-blue-500/20 hover:border-blue-500/50",
      link: "https://drive.google.com/file/d/1WNlqnIhkgVapjrB3Ntwoz3nt8E32zr0-/view?usp=drive_link"
    },
    { 
      title: "Introduction to Hardware and Operating Systems", 
      issuer: "IBM (Coursera)",
      iconColor: "text-blue-500",
      iconBg: "bg-blue-600/20 hover:border-blue-600/50",
      link: "https://drive.google.com/file/d/1WNlqnIhkgVapjrB3Ntwoz3nt8E32zr0-/view?usp=sharing"
    },
    { 
      title: "Basics of Data Structures & Algorithms", 
      issuer: "Centre for Professional Enhancement, Lovely Professional University",
      iconColor: "text-orange-400",
      iconBg: "bg-orange-500/20 hover:border-orange-500/50",
      link: "https://drive.google.com/file/d/1CdP9iDYYm8JZW55Lb7jQy6hsQiFfxiyb/view?usp=sharing"
    },
  ];

  return (
    <div id="certifications" className="mt-12 bg-[#09090F] border border-white/5 rounded-2xl p-8 scroll-mt-24">
      <div className="flex items-center justify-between mb-10">
         <h3 className="flex items-center gap-2 text-white font-semibold">
           <span className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center text-green-400 text-sm">🏅</span> 
           Certifications & Professional Courses
         </h3>
      </div>

      <div className="flex flex-col gap-4">
        {certifications.map((cert, index) => (
          <div key={index} className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 rounded-xl bg-white/5 border border-white/5 hover:border-white/20 transition-all group">
            <div className="flex items-center gap-4">
              <div className={`w-10 h-10 rounded-full bg-black flex items-center justify-center shrink-0 border border-white/10 transition-colors ${cert.iconBg}`}>
                <Award className={`w-5 h-5 ${cert.iconColor}`} />
              </div>
              <div>
                <h4 className="text-base font-bold text-white leading-tight mb-1">{cert.title}</h4>
                <p className="text-xs font-medium text-gray-400">{cert.issuer}</p>
              </div>
            </div>
            
            {cert.link && (
              <Link href={cert.link} target="_blank" className="flex items-center gap-1.5 text-xs font-medium text-green-400 hover:text-green-300 transition-colors bg-green-500/10 hover:bg-green-500/20 px-4 py-2 rounded-full w-max shrink-0 md:ml-4">
                <ExternalLink className="w-3.5 h-3.5" /> View Credential
              </Link>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
