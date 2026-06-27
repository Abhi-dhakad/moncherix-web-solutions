import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { FAQS_DATA } from "../data";
import LucideIcon from "./LucideIcon";

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleFAQ = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section 
      id="faq" 
      className="relative py-24 bg-[#020204] overflow-hidden"
    >
      <div className="absolute inset-0 bg-grid-purple opacity-[0.15] pointer-events-none" />
      
      {/* Background glow orb */}
      <div className="absolute top-1/4 right-0 w-[450px] h-[450px] bg-purple-950/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="inline-block"
          >
            <span className="text-xs font-semibold tracking-[0.25em] uppercase text-purple-400 bg-purple-950/20 px-4 py-1.5 rounded-full border border-purple-500/20">
              QUESTIONS & ANSWERS
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-6 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl"
          >
            Frequently Asked{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
              Questions
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-4 text-neutral-400 text-sm md:text-base leading-relaxed"
          >
            Get instant insights into our technical stack, package delivery timelines, mobile responsiveness, design iterations, and source repository ownership policies.
          </motion.p>
        </div>

        {/* Accordions Container */}
        <div className="max-w-4xl mx-auto space-y-4">
          {FAQS_DATA.map((faq, index) => {
            const isOpen = openId === faq.id;
            return (
              <motion.div
                key={faq.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className={`rounded-3xl border transition-all duration-300 overflow-hidden bento-card ${
                  isOpen 
                    ? "border-cyan-500/30 bg-white/5 shadow-[0_0_20px_rgba(6,182,212,0.1)]" 
                    : "border-white/10 bg-white/5 hover:border-white/20"
                }`}
              >
                {/* Accordion Trigger Header */}
                <button
                  onClick={() => toggleFAQ(faq.id)}
                  className="w-full flex items-center justify-between p-5 md:p-6 text-left focus:outline-none"
                >
                  <span className="font-display text-sm md:text-base font-bold text-white pr-4">
                    {faq.question}
                  </span>
                  
                  {/* Plus / Minus or Arrow morph */}
                  <div className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                    isOpen 
                      ? "border-cyan-400 bg-cyan-950 text-cyan-400 rotate-180" 
                      : "border-neutral-800 text-neutral-500"
                  }`}>
                    <LucideIcon name="ChevronDown" size={14} />
                  </div>
                </button>

                {/* Accordion Content Panel */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-5 md:px-6 pb-6 pt-1 border-t border-neutral-900/60 text-xs md:text-sm text-neutral-400 leading-relaxed font-sans">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
