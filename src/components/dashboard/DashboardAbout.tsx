"use client";

export default function DashboardAbout() {
  return (
    <div id="about" className="w-full mt-24 mb-12 scroll-mt-32">
      <div className="flex flex-col md:flex-row items-center gap-12 md:gap-20">
        
        {/* Left Side: Text */}
        <div className="flex-1 flex flex-col justify-center">
          <h2 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-purple-600 mb-2">
            Hello, I'm
          </h2>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-8 tracking-tight uppercase">
            Bukke Giridhar Naik
          </h2>
          
          <div className="text-gray-400 text-lg leading-relaxed space-y-4 text-justify">
            <p>
              Hello! I'm Bukke Giridhar Naik, a passionate Computer Science and Engineering student at Lovely Professional University. I specialize in Backend Development, Full-Stack Engineering, and Artificial Intelligence. My focus is on building scalable web applications, intelligent systems, and efficient backend architectures.
            </p>
            <p>
              I enjoy solving complex problems and transforming innovative ideas into real-world digital products. My experience includes building AI-powered platforms, REST APIs, machine learning pipelines, and modern web applications using technologies like Python, FastAPI, React, and Node.js.
            </p>
            <p>
              I am driven by innovation and a commitment to writing clean, optimized, and production-ready code.
            </p>
          </div>
        </div>

        {/* Right Side: Image */}
        <div className="flex-shrink-0 w-full md:w-[450px] flex justify-center md:justify-end mt-12 md:mt-0">
          <div className="relative w-[300px] h-[300px] md:w-[400px] md:h-[400px]">
            {/* Glowing ring behind the image */}
            <div className="absolute inset-0 rounded-full border border-purple-500/20 bg-purple-500/10 shadow-[0_0_50px_rgba(168,85,247,0.15)] animate-[pulse_4s_ease-in-out_infinite]" />
            <img 
              src="/logo/profile.jpg" 
              alt="Bukke Giridhar Naik" 
              className="absolute inset-0 w-full h-full object-cover rounded-full z-10 border-4 border-[#09090F]"
            />
          </div>
        </div>

      </div>
    </div>
  );
}
