import { motion } from "motion/react";
import LucideIcon from "./LucideIcon";

export default function About() {
  const highlights = [
    {
      icon: "Award",
      title: "Excellence Driven",
      description: "We avoid dull structures. Every pixel is customized with high-end dark neon accents matching your exact corporate signature."
    },
    {
      icon: "Zap",
      title: "Engineered Speed",
      description: "Our static frameworks render instantly. We optimize for high SEO visibility, clean semantic indexing, and minimal layout shift."
    },
    {
      icon: "Users",
      title: "Direct Access",
      description: "No middlemen or complex ticketing setups. You interact directly with the core engineering team via direct WhatsApp or Email loops."
    }
  ];

  return (
    <section 
      id="about" 
      className="relative py-24 bg-[#020204] overflow-hidden"
    >
      <div className="absolute inset-0 bg-grid-purple opacity-[0.15] pointer-events-none" />
      
      {/* Background neon elements */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[350px] h-[350px] bg-cyan-900/10 rounded-full blur-[80px] pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Column (7 cols) */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="inline-block"
            >
              <span className="text-xs font-semibold tracking-[0.25em] uppercase text-cyan-400 bg-cyan-950/20 px-4 py-1.5 rounded-full border border-cyan-500/20">
                ABOUT OUR AGENCY
              </span>
            </motion.div>
            
            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-6 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl"
            >
              Powering Brands with{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
                Unmatched Visuals
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 text-neutral-300 text-sm md:text-base leading-relaxed font-sans"
            >
              At **Moncherix Web Solutions**, we are digital architects committed to delivering elite-tier web systems. Our workflow centers around pristine craftsmanship, cutting-edge responsive structures, and functional animations. We do not compromise on code safety or asset optimization.
            </motion.p>

            {/* Design Philosophy Overlay card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mt-8 p-8 bento-card border border-white/10 bento-card-glow-purple relative overflow-hidden text-left w-full"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-500/5 to-pink-500/5 blur-2xl rounded-full" />
              <h3 className="font-display text-xl font-bold text-white mb-3 flex items-center gap-2">
                <span className="text-purple-400">💡</span> Modern Design Philosophy
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed font-sans">
                We design with spacious negative padding, tight high-contrast typography, and dark-mode frameworks default by choice. No unnecessary technical clutter, no generic placeholders — just clear, high-converting architectures designed to scale.
              </p>
            </motion.div>

            {/* Why Choose Us Grid */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 w-full text-left">
              {highlights.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="p-5 bento-card border border-white/10 bento-card-glow-blue flex flex-col justify-between"
                >
                  <div>
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-950/40 border border-cyan-500/25 text-cyan-400 mb-4">
                      <LucideIcon name={item.icon} size={18} />
                    </div>
                    <h4 className="font-display text-sm font-bold text-white uppercase tracking-wider">{item.title}</h4>
                    <p className="mt-2 text-xs text-slate-400 leading-relaxed font-sans">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Metrics & Graphics Column (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-center items-center">
            <div className="grid grid-cols-2 gap-4 w-full max-w-[360px] sm:max-w-md">
              
              {/* Metric Box 1 */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative p-6 bento-card border border-white/10 bento-card-glow-blue flex flex-col items-center text-center group cursor-default"
              >
                <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-r from-cyan-500 to-indigo-500 opacity-0 group-hover:opacity-10 blur-sm transition-opacity duration-300" />
                <span className="font-display text-4xl font-extrabold text-cyan-400 text-glow-blue">50+</span>
                <span className="text-xs text-slate-300 font-semibold tracking-wider uppercase mt-3">Projects Delivered</span>
                <span className="text-[10px] text-slate-500 font-mono mt-1">100% SUCCESS RATE</span>
              </motion.div>

              {/* Metric Box 2 */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="relative p-6 bento-card border border-white/10 bento-card-glow-purple flex flex-col items-center text-center group cursor-default"
              >
                <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-r from-indigo-500 to-purple-500 opacity-0 group-hover:opacity-10 blur-sm transition-opacity duration-300" />
                <span className="font-display text-4xl font-extrabold text-purple-400 text-glow-purple">100%</span>
                <span className="text-xs text-slate-300 font-semibold tracking-wider uppercase mt-3">Responsive</span>
                <span className="text-[10px] text-slate-500 font-mono mt-1">MOBILE FIRST RULES</span>
              </motion.div>

              {/* Metric Box 3 */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="relative p-6 bento-card border border-white/10 bento-card-glow-purple flex flex-col items-center text-center group cursor-default"
              >
                <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-r from-purple-500 to-pink-500 opacity-0 group-hover:opacity-10 blur-sm transition-opacity duration-300" />
                <span className="font-display text-4xl font-extrabold text-pink-400 text-glow-purple">3+</span>
                <span className="text-xs text-slate-300 font-semibold tracking-wider uppercase mt-3">Years Leadership</span>
                <span className="text-[10px] text-slate-500 font-mono mt-1">PROVEN ARCHITECTURE</span>
              </motion.div>

              {/* Metric Box 4 */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="relative p-6 bento-card border border-white/10 bento-card-glow-blue flex flex-col items-center text-center group cursor-default"
              >
                <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-r from-cyan-500 to-purple-500 opacity-0 group-hover:opacity-10 blur-sm transition-opacity duration-300" />
                <span className="font-display text-4xl font-extrabold text-white text-glow-white">99</span>
                <span className="text-xs text-slate-300 font-semibold tracking-wider uppercase mt-3">Lighthouse Score</span>
                <span className="text-[10px] text-slate-500 font-mono mt-1">BLAZING-FAST RENDER</span>
              </motion.div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
