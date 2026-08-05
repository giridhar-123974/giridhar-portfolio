"use client";

import { Mail, Send, MapPin, CheckCircle2 } from "lucide-react";
import { useState } from "react";

export default function DashboardContact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData);
    
    // Format the email content securely
    const mailtoSubject = encodeURIComponent(`Portfolio Contact: ${data.subject}`);
    const mailtoBody = encodeURIComponent(
      `Name: ${data.name}\nEmail: ${data.email}\n\nMessage:\n${data.message}`
    );
    
    // Redirect instantly to the user's native email client
    window.location.href = `mailto:bukkegiridharnaik@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`;
    
    // Show success message and reset form
    setIsSuccess(true);
    (e.target as HTMLFormElement).reset();
    setTimeout(() => setIsSuccess(false), 5000);
    setIsSubmitting(false);
  };

  return (
    <div id="contact" className="mt-12 bg-[#09090F] border border-white/5 rounded-2xl p-8 scroll-mt-24">
      <div className="flex items-center justify-between mb-8">
         <h3 className="flex items-center gap-2 text-white font-semibold">
           <span className="w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 text-sm">💬</span> 
           Contact Me
         </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Contact Info */}
        <div className="flex flex-col gap-6">
          <h4 className="text-3xl font-bold text-white">Let's build something <span className="text-purple-400">great together!</span></h4>
          <p className="text-sm text-gray-400 leading-relaxed">Feel free to reach out for collaborations, opportunities, or just to say hi.</p>
          
          <div className="flex flex-col gap-5 mt-6">
            <a href="mailto:bukkegiridharnaik@gmail.com" className="flex items-center gap-4 text-gray-300 hover:text-white transition-colors group">
              <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-purple-500/20 group-hover:text-purple-400 transition-colors border border-white/5">
                <Mail className="w-5 h-5" />
              </div>
              <span className="text-sm font-medium">bukkegiridharnaik@gmail.com</span>
            </a>
            
            <div className="flex items-center gap-4 text-gray-300">
              <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center border border-white/5">
                <MapPin className="w-5 h-5" />
              </div>
              <span className="text-sm font-medium">Kadapa, Andhra Pradesh, India</span>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-black/40 border border-white/5 rounded-xl p-6 md:p-8">
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <input type="text" name="name" required placeholder="Your Name" className="bg-white/5 border border-white/10 rounded-lg px-4 py-3.5 text-sm text-white focus:outline-none focus:border-purple-500 transition-colors" />
              <input type="email" name="email" required placeholder="Your Email" className="bg-white/5 border border-white/10 rounded-lg px-4 py-3.5 text-sm text-white focus:outline-none focus:border-purple-500 transition-colors" />
            </div>
            <input type="text" name="subject" required placeholder="Subject" className="bg-white/5 border border-white/10 rounded-lg px-4 py-3.5 text-sm text-white focus:outline-none focus:border-purple-500 transition-colors" />
            <textarea name="message" required placeholder="Your Message" rows={4} className="bg-white/5 border border-white/10 rounded-lg px-4 py-3.5 text-sm text-white focus:outline-none focus:border-purple-500 transition-colors resize-none"></textarea>
            
            <button 
              type="submit" 
              disabled={isSubmitting || isSuccess}
              className={`flex items-center justify-center gap-2 text-white py-3.5 rounded-lg text-sm font-semibold transition-all mt-2 ${
                isSuccess 
                  ? 'bg-emerald-600 hover:bg-emerald-600 cursor-default' 
                  : 'bg-purple-600 hover:bg-purple-500'
              } disabled:opacity-70`}
            >
              {isSuccess ? (
                <>Message Sent Successfully <CheckCircle2 className="w-4 h-4" /></>
              ) : isSubmitting ? (
                "Sending..."
              ) : (
                <>Send Message <Send className="w-4 h-4" /></>
              )}
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}
