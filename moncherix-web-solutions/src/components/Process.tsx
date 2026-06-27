import { motion } from "motion/react";
import { PROCESS_STEPS } from "../data";
import LucideIcon from "./LucideIcon";

export default function Process() {
  return (
    <section 
      id="process" 
      className="relative py-24 bg-[#020204] overflow-hidden"
    >
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.2] pointer-events-none" />
      
      {/* Background blobs */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-950/10 rounded-full blur-[110px] pointer-events-none" />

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
              OUR WORKFLOW
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-6 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl"
          >
            From Initial Blueprint To{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
              Live Deployment
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-4 text-slate-400 text-sm md:text-base leading-relaxed"
          >
            We adhere to a thorough, structured, and collaborative development flow that ensures transparency, pixel-perfect UI execution, and flawless technical launches.
          </motion.p>
        </div>

        {/* Process Stepper Container */}
        <div className="relative">
          
          {/* Vertical connecting line for desktop & mobile */}
          <div className="absolute left-[31px] md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-cyan-500 via-indigo-500 to-purple-600 opacity-20 transform -translate-x-1/2 hidden md:block" />
          
          {/* Timeline Steps */}
          <div className="space-y-16 md:space-y-24">
            {PROCESS_STEPS.map((step, index) => {
              const isEven = index % 2 === 0;
              return (
                <div 
                  key={step.number}
                  className={`flex flex-col md:flex-row items-stretch md:items-center relative ${
                    isEven ? "md:flex-row-reverse" : ""
                  }`}
                >
                  
                  {/* Outer connecting circle (The node) */}
                  <div className="absolute left-[31px] md:left-1/2 top-0 md:top-1/2 transform -translate-x-1/2 md:-translate-y-1/2 z-20 flex h-16 w-16 items-center justify-center rounded-full bg-[#020204] border border-white/10">
                    <div className="relative flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-cyan-500/10 to-purple-600/10 border border-white/10 text-white font-mono text-sm font-bold group">
                      <div className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 opacity-0 group-hover:opacity-20 blur-sm transition-opacity duration-300" />
                      0{step.number}
                    </div>
                  </div>

                  {/* Left Column (Spacer or Content) */}
                  <div className="w-full md:w-1/2 md:pr-12 md:pl-12 flex justify-start md:justify-end">
                    {!isEven ? (
                      /* Card layout for Left alignment steps */
                      <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6, type: "spring" }}
                        className="w-full pl-16 md:pl-0"
                      >
                        <div className="p-8 bento-card border border-white/10 bento-card-glow-blue relative">
                          <div className="flex items-center gap-3 mb-4">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-950/40 border border-cyan-500/25 text-cyan-400">
                              <LucideIcon name={step.iconName} size={18} />
                            </div>
                            <h3 className="font-display text-lg font-bold text-white tracking-tight">
                              {step.title}
                            </h3>
                          </div>
                          
                          <p className="text-sm text-neutral-400 leading-relaxed font-sans mb-4">
                            {step.description}
                          </p>

                          <ul className="space-y-2 border-t border-neutral-900/60 pt-4">
                            {step.details.map((detail) => (
                              <li key={detail} className="flex items-start gap-2 text-xs text-neutral-300">
                                <span className="text-cyan-400 font-bold shrink-0 mt-0.5">•</span>
                                <span className="font-sans leading-relaxed">{detail}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    ) : (
                      /* Spacer for desktop symmetry */
                      <div className="hidden md:block w-full" />
                    )}
                  </div>

                  {/* Right Column (Spacer or Content) */}
                  <div className="w-full md:w-1/2 md:pl-12 md:pr-12 flex justify-start">
                    {isEven ? (
                      /* Card layout for Right alignment steps (Even indexed) */
                      <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6, type: "spring" }}
                        className="w-full pl-16 md:pl-0"
                      >
                        <div className="p-8 bento-card border border-white/10 bento-card-glow-purple relative">
                          <div className="flex items-center gap-3 mb-4">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-950/40 border border-purple-500/25 text-purple-400">
                              <LucideIcon name={step.iconName} size={18} />
                            </div>
                            <h3 className="font-display text-lg font-bold text-white tracking-tight">
                              {step.title}
                            </h3>
                          </div>
                          
                          <p className="text-sm text-neutral-400 leading-relaxed font-sans mb-4">
                            {step.description}
                          </p>

                          <ul className="space-y-2 border-t border-neutral-900/60 pt-4">
                            {step.details.map((detail) => (
                              <li key={detail} className="flex items-start gap-2 text-xs text-neutral-300">
                                <span className="text-purple-400 font-bold shrink-0 mt-0.5">•</span>
                                <span className="font-sans leading-relaxed">{detail}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    ) : (
                      /* Spacer for desktop symmetry */
                      <div className="hidden md:block w-full" />
                    )}
                  </div>

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
