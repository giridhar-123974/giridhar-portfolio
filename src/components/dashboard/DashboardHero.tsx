"use client";

import { useEffect, useState, useRef } from "react";
import { ExternalLink, Mail, FileText } from "lucide-react";
import Link from "next/link";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";

export default function DashboardHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Mouse Parallax Effect
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 150, mass: 0.5 };
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);

  const heroX = useTransform(springX, [-0.5, 0.5], [-12, 12]);
  const heroY = useTransform(springY, [-0.5, 0.5], [-12, 12]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  // Scroll Parallax Effect
  const { scrollY } = useScroll();
  const scrollScale = useTransform(scrollY, [0, 500], [1, 0.97]);
  const scrollOpacity = useTransform(scrollY, [0, 500], [1, 0.5]);

  // Typewriter Effect (Runs ONLY once)
  const fullTitle = "Backend & API Developer";
  const [currentText, setCurrentText] = useState("");
  const [isTypingComplete, setIsTypingComplete] = useState(false);

  useEffect(() => {
    let i = 0;
    const typeSpeed = 80;
    
    // Slight delay before typing starts to match the stagger entrance
    const startDelay = setTimeout(() => {
      const timer = setInterval(() => {
        if (i < fullTitle.length) {
          setCurrentText(fullTitle.substring(0, i + 1));
          i++;
        } else {
          clearInterval(timer);
          setIsTypingComplete(true);
        }
      }, typeSpeed);
      return () => clearInterval(timer);
    }, 1200);

    return () => clearTimeout(startDelay);
  }, [fullTitle]);

  // Framer Motion Variants
  const containerVariants: any = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants: any = {
    hidden: { opacity: 0, y: 80 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1.2, ease: "easeOut" }
    }
  };

  const maskRevealVariants: any = {
    hidden: { y: "100%", opacity: 0, letterSpacing: "-0.05em" },
    visible: { 
      y: "0%", 
      opacity: 1,
      letterSpacing: "normal",
      transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] } // Apple-like spring/ease
    }
  };

  return (
    <motion.div 
      id="home" 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ scale: scrollScale, opacity: scrollOpacity }}
      className="w-full flex flex-col md:flex-row items-center gap-12 scroll-mt-32 pt-16 relative"
    >
      
      {/* Background Glow pulsing */}
      <motion.div 
        animate={{ opacity: [0.3, 0.6, 0.3], scale: [1, 1.05, 1] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-purple-600/20 blur-[120px] rounded-full pointer-events-none -z-10"
      />

      {/* Left Content */}
      <motion.div 
        style={{ x: heroX, y: heroY }}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="flex-1 flex flex-col justify-center"
      >
        
        {/* Main Heading with Mask Reveal */}
        <div className="overflow-hidden mb-2 pb-2">
          <motion.h1 
            variants={maskRevealVariants}
            className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-[1.1] tracking-tight"
          >
            AI/ML & Full Stack
          </motion.h1>
        </div>
        
        {/* Gradient Heading with Mask Reveal & Shimmer */}
        <div className="overflow-hidden mb-8 pb-2 relative">
          <motion.h1 
            variants={maskRevealVariants}
            className="text-4xl md:text-5xl lg:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-purple-600 leading-[1.1] tracking-tight relative z-10"
          >
            Developer
            {/* Shimmer effect overlay */}
            <motion.div 
              initial={{ x: "-100%", opacity: 0 }}
              animate={{ x: "200%", opacity: [0, 0.5, 0] }}
              transition={{ delay: 2, duration: 1.5, ease: "easeInOut" }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent z-20 pointer-events-none mix-blend-overlay"
            />
          </motion.h1>
        </div>
        
        {/* Subtitle / Typewriter */}
        <motion.div variants={itemVariants} className="flex items-center text-2xl md:text-3xl text-gray-300 mb-6 font-medium h-10">
          <span>{currentText}</span>
          <motion.span 
            animate={{ opacity: isTypingComplete ? [1, 0, 1] : 1 }}
            transition={{ duration: 0.8, repeat: isTypingComplete ? Infinity : 0, ease: "linear" }}
            className="w-[3px] h-8 bg-purple-500 ml-1"
          />
        </motion.div>
        
        <motion.p variants={itemVariants} className="text-gray-400 max-w-xl mb-8 text-lg leading-relaxed">
          Building innovative, functional, and user-friendly web solutions with a passion for clean code and seamless experiences.
        </motion.p>
        
        {/* Tech Pills */}
        <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-3 mb-10">
          {["Python", "FastAPI", "React", "Node.js", "MongoDB"].map((tech) => (
            <motion.span 
              key={tech} 
              whileHover={{ scale: 1.12, rotate: 5, boxShadow: "0 0 15px rgba(168,85,247,0.4)", borderColor: "rgba(168,85,247,0.5)" }}
              transition={{ duration: 0.25 }}
              className="px-5 py-2 rounded-full border border-white/20 text-gray-300 text-sm font-medium transition-colors cursor-default bg-white/5"
            >
              {tech}
            </motion.span>
          ))}
        </motion.div>
        
        {/* Action Buttons */}
        <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-4">
          <motion.div whileHover={{ scale: 1.05, y: -4 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>
            <Link href="#projects" className="group relative flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl border border-white/20 text-white font-semibold overflow-hidden shadow-[0_0_15px_rgba(0,0,0,0.5)] bg-black/30">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600/0 via-purple-600/20 to-purple-600/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <span className="relative z-10 flex items-center gap-2">Projects <ExternalLink className="w-4 h-4" /></span>
            </Link>
          </motion.div>
          
          <motion.div whileHover={{ scale: 1.05, y: -4 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>
            <Link href="#contact" className="group relative flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl border border-white/20 text-white font-semibold overflow-hidden shadow-[0_0_15px_rgba(0,0,0,0.5)] bg-black/30">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600/0 via-purple-600/20 to-purple-600/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <span className="relative z-10 flex items-center gap-2">Contact <Mail className="w-4 h-4" /></span>
            </Link>
          </motion.div>
          
          <motion.div whileHover={{ scale: 1.05, y: -4 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>
            <a href="https://docs.google.com/document/d/17sw6NkIITypBaXn8YzL1vPRLsjFtCFnH/edit?usp=drive_link&ouid=108382056500703121054&rtpof=true&sd=true" target="_blank" className="group relative flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl border border-white/20 text-white font-semibold overflow-hidden shadow-[0_0_15px_rgba(0,0,0,0.5)] bg-black/30 md:mt-0 mt-2">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600/0 via-purple-600/20 to-purple-600/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <span className="relative z-10 flex items-center gap-2">CV <FileText className="w-4 h-4" /></span>
            </a>
          </motion.div>
        </motion.div>
        
      </motion.div>

      {/* Right Image/Graphic Area */}
      <motion.div 
        style={{ x: heroX, y: heroY }}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.8, duration: 1.2, ease: "easeOut" }}
        className="flex-1 w-full flex items-center justify-center relative"
      >
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none"></div>
        
        {/* Infinite Float Animation for Image */}
        <motion.div 
          animate={{ y: [-10, 10, -10] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="relative z-10 w-full max-w-[350px] md:max-w-[450px] h-auto"
        >
          <img 
            src="/illustration.png" 
            alt="Development Illustration" 
            className="w-full h-auto object-contain drop-shadow-2xl"
          />
        </motion.div>
      </motion.div>
      
    </motion.div>
  );
}
