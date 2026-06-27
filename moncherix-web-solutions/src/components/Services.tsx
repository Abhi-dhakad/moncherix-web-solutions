import { motion } from "motion/react";
import { SERVICES_DATA } from "../data";
import LucideIcon from "./LucideIcon";

export default function Services() {
  return (
    <section 
      id="services" 
      className="relative py-24 bg-[#020204] overflow-hidden"
    >
      {/* Background static grid for alignment feel */}
      <div className="absolute inset-0 bg-grid-purple opacity-[0.2] pointer-events-none" />
      
      {/* Glowing atmospheric dots */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-purple-900/10 rounded-full blur-[100px] pointer-events-none" />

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
            <span className="text-xs font-semibold tracking-[0.25em] uppercase text-cyan-400 bg-cyan-950/20 px-4 py-1.5 rounded-full border border-cyan-500/20">
              OUR SERVICES
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-6 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl"
          >
            Tailored Digital Solutions For{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
              Every Industry
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-4 text-neutral-400 text-sm md:text-base leading-relaxed"
          >
            Whether you are a creative individual looking for an interactive portfolio or a business targeting high-volume leads, we engineer high-performance web spaces that yield measurable results.
          </motion.p>
        </div>

        {/* Services Bento Grid (Staggered layout on desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES_DATA.map((service, index) => {
            const isHighSpanned = index === 0 || index === 3 || index === 7;
            const glowTheme = isHighSpanned ? "bento-card-glow-blue" : "bento-card-glow-purple";
            const glowColor = isHighSpanned ? "bg-cyan-500/5" : "bg-purple-500/5";
            const hoverGlowColor = isHighSpanned ? "group-hover:bg-cyan-500/15" : "group-hover:bg-purple-500/15";

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
                className={`relative group bento-card border border-white/10 p-8 overflow-hidden flex flex-col justify-between transition-all duration-400 cursor-default ${glowTheme} ${
                  isHighSpanned ? "lg:col-span-2" : "lg:col-span-1"
                }`}
              >
                {/* Subtle top light effect */}
                <div className={`absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r ${service.gradient} opacity-30 group-hover:opacity-100 transition-opacity duration-300`} />
                
                {/* Glowing radial background inside card */}
                <div className={`absolute -top-16 -right-16 w-36 h-36 rounded-full blur-[40px] pointer-events-none transition-all duration-500 ${glowColor} ${hoverGlowColor}`} />

                {/* Core Content */}
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-8">
                    {/* Icon Circle */}
                    <div className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${service.gradient} shadow-lg text-white group-hover:scale-105 transition-transform duration-300`}>
                      <LucideIcon name={service.iconName} className="text-white" size={22} />
                    </div>
                    {/* Top Right index number in space cadet monospaced style */}
                    <span className="font-mono text-xs font-semibold text-slate-500 tracking-wider">
                      [0{(index + 1).toString()}]
                    </span>
                  </div>

                  {/* Service Title */}
                  <h3 className="font-display text-2xl font-bold tracking-tight text-white group-hover:text-cyan-400 transition-colors duration-300">
                    {service.title}
                  </h3>

                  {/* Service Description */}
                  <p className="mt-4 text-sm text-slate-400 leading-relaxed font-sans">
                    {service.description}
                  </p>

                  {/* Features Checklist */}
                  <ul className="mt-6 space-y-3 border-t border-white/10 pt-6">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-xs text-slate-300">
                        <div className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-cyan-950/40 text-cyan-400 border border-cyan-500/20 mt-0.5">
                          <LucideIcon name="Check" size={10} />
                        </div>
                        <span className="font-sans leading-tight">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom design accent */}
                <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between text-[10px] font-mono text-slate-500 tracking-widest relative z-10">
                  <span>STAGE-READY SYSTEM</span>
                  <span className="text-cyan-400/80 font-bold group-hover:translate-x-1 transition-transform duration-300">EXPLORE SERVICES →</span>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
