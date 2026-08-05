"use client";

import { useEffect, useState } from "react";
import { Code2, User, Globe } from "lucide-react";
import { SiGithub } from "react-icons/si";

export default function SplashScreen({ onComplete }: { onComplete: () => void }) {
  const [text, setText] = useState("");
  const fullText = "BUKKE GIRIDHAR NAIK";
  const [isFadingOut, setIsFadingOut] = useState(false);

  useEffect(() => {
    // Typing effect
    let currentIndex = 0;
    const typingInterval = setInterval(() => {
      if (currentIndex <= fullText.length) {
        setText(fullText.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(typingInterval);
      }
    }, 100);

    // Fade out sequence
    const fadeOutTimer = setTimeout(() => {
      setIsFadingOut(true);
    }, 3000);

    // Complete sequence
    const completeTimer = setTimeout(() => {
      onComplete();
    }, 3500);

    return () => {
      clearInterval(typingInterval);
      clearTimeout(fadeOutTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  return (
    <div 
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0C0C14] transition-all duration-500 ease-in-out ${
        isFadingOut ? "opacity-0 -translate-y-full" : "opacity-100 translate-y-0"
      }`}
    >
      <div className="flex items-center gap-6 mb-12">
        <div className="w-16 h-16 rounded-full bg-[#130E24] border border-purple-500/20 flex items-center justify-center shadow-[0_0_30px_rgba(168,85,247,0.3)]">
          <Code2 className="w-6 h-6 text-purple-400" />
        </div>
        <div className="w-16 h-16 rounded-full bg-[#130E24] border border-purple-500/20 flex items-center justify-center shadow-[0_0_30px_rgba(168,85,247,0.3)]">
          <User className="w-6 h-6 text-purple-400" />
        </div>
        <div className="w-16 h-16 rounded-full bg-[#130E24] border border-purple-500/20 flex items-center justify-center shadow-[0_0_30px_rgba(168,85,247,0.3)]">
          <SiGithub className="w-6 h-6 text-purple-400" />
        </div>
      </div>

      <div className="text-center mb-16">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 tracking-tight">
          Welcome To My
        </h1>
        <h1 className="text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-blue-500 tracking-tight">
          Developer Portfolio
        </h1>
      </div>

      <div className="flex items-center justify-center gap-2 text-purple-400 text-xl font-mono">
        <Globe className="w-6 h-6 opacity-80" />
        <span>{text}</span>
        <span className="w-3 h-8 bg-purple-500 animate-pulse ml-1"></span>
      </div>
    </div>
  );
}
