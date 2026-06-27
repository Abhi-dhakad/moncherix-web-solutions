import React from "react";
import { motion } from "motion/react";
import { Mail, Instagram } from "lucide-react";

export default function FloatingContact() {
  const emailAddress = "moncherixwebsolutions@gmail.com";
  const instagramUrl = "https://instagram.com/moncherix.ai___";

  return (
    <div className="fixed bottom-20 right-6 md:bottom-auto md:top-1/2 md:-translate-y-1/2 md:right-8 z-45 flex flex-col gap-3.5 md:gap-4 pointer-events-none">
      {/* Email Button */}
      <motion.a
        href={`mailto:${emailAddress}`}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
        className="pointer-events-auto group relative flex h-11 w-11 md:h-12 md:w-12 items-center justify-center rounded-full bg-slate-950/40 border border-white/10 text-cyan-400 hover:text-cyan-300 hover:border-cyan-500/30 shadow-[0_0_20px_rgba(6,182,212,0.15)] hover:shadow-[0_0_25px_rgba(6,182,212,0.35)] backdrop-blur-md transition-all duration-300 hover:scale-[1.08]"
        aria-label="Email Moncherix"
      >
        <Mail size={18} className="md:w-5 md:h-5 transition-transform duration-300 group-hover:scale-110" />
        
        {/* Slide-out tooltip label (desktop only) */}
        <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 hidden md:block opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-300 px-3 py-1.5 rounded-lg bg-slate-950/80 border border-white/10 text-[11px] font-mono tracking-widest text-slate-300 uppercase whitespace-nowrap pointer-events-none backdrop-blur-md shadow-lg">
          Email Us
        </span>

        {/* Soft glowing halo behind */}
        <div className="absolute inset-0 rounded-full bg-cyan-500/10 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
      </motion.a>

      {/* Instagram Button */}
      <motion.a
        href={instagramUrl}
        target="_blank"
        rel="noreferrer"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
        className="pointer-events-auto group relative flex h-11 w-11 md:h-12 md:w-12 items-center justify-center rounded-full bg-slate-950/40 border border-white/10 text-purple-400 hover:text-purple-300 hover:border-purple-500/30 shadow-[0_0_20px_rgba(168,85,247,0.15)] hover:shadow-[0_0_25px_rgba(168,85,247,0.35)] backdrop-blur-md transition-all duration-300 hover:scale-[1.08]"
        aria-label="Follow Moncherix on Instagram"
      >
        <Instagram size={18} className="md:w-5 md:h-5 transition-transform duration-300 group-hover:scale-110" />

        {/* Slide-out tooltip label (desktop only) */}
        <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 hidden md:block opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-300 px-3 py-1.5 rounded-lg bg-slate-950/80 border border-white/10 text-[11px] font-mono tracking-widest text-slate-300 uppercase whitespace-nowrap pointer-events-none backdrop-blur-md shadow-lg">
          Instagram
        </span>

        {/* Soft glowing halo behind */}
        <div className="absolute inset-0 rounded-full bg-purple-500/10 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
      </motion.a>
    </div>
  );
}
