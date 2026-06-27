import React from "react";
import { motion } from "motion/react";
import { ArrowRight, Sparkles, MessageSquare } from "lucide-react";

export default function Hero() {
  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <section 
      id="home" 
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#020204] pt-32 pb-24"
    >
      {/* Background grid + luxury scroll effect */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />

      {/* Luxury glow orbs - softer and more refined */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 h-[500px] w-[500px] rounded-full bg-indigo-500/5 blur-[120px] pointer-events-none animate-pulse-glow" />
      <div className="absolute bottom-1/4 left-1/3 h-[400px] w-[400px] rounded-full bg-cyan-500/5 blur-[120px] pointer-events-none animate-pulse-glow" style={{ animationDelay: "2s" }} />
      <div className="absolute bottom-1/4 right-1/3 h-[400px] w-[400px] rounded-full bg-purple-500/5 blur-[120px] pointer-events-none animate-pulse-glow" style={{ animationDelay: "4s" }} />

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 z-10 w-full text-center">
        {/* Elegant mini badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold tracking-widest text-slate-400 uppercase backdrop-blur-md mb-8"
        >
          <Sparkles size={11} className="text-purple-400 animate-pulse" />
          <span>Bespoke Web Atelier</span>
        </motion.div>

        {/* Company Name as main focus */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="space-y-4"
        >
          <h1 className="font-display text-5xl font-black tracking-tight text-white sm:text-6xl md:text-7xl lg:text-8xl">
            Moncherix
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-indigo-300 to-purple-500">
              Web Solutions
            </span>
          </h1>
        </motion.div>

        {/* One short premium tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-8 max-w-2xl mx-auto text-base text-slate-400 md:text-lg lg:text-xl font-light tracking-wide leading-relaxed"
        >
          We craft high-performance, bespoke digital experiences for forward-thinking brands worldwide.
        </motion.p>

        {/* Two Call to Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-5"
        >
          <a
            href="#portfolio"
            onClick={(e) => handleScrollTo(e, "portfolio")}
            className="group relative inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-cyan-500 to-purple-600 px-8 py-4 text-sm font-semibold text-white transition-all duration-300 hover:scale-[1.03] shadow-[0_0_20px_rgba(6,182,212,0.2)] hover:shadow-[0_0_25px_rgba(6,182,212,0.4)]"
          >
            View Portfolio
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </a>

          <a
            href="#contact"
            onClick={(e) => handleScrollTo(e, "contact")}
            className="group inline-flex items-center justify-center gap-2.5 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20 px-8 py-4 text-sm font-semibold text-slate-300 hover:text-white transition-all duration-300"
          >
            <MessageSquare size={16} className="text-purple-400" />
            Hire Us
          </a>
        </motion.div>
      </div>
    </section>
  );
}
