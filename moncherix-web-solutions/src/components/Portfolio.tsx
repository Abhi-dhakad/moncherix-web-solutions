import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { PORTFOLIO_DATA } from "../data";
import LucideIcon from "./LucideIcon";

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Photography Portfolio", "AI Platform", "Makeup Portfolio", "E-Commerce", "Gym & Fitness", "Cafe & Restaurant"];

  const filteredProjects = selectedCategory === "All"
    ? PORTFOLIO_DATA
    : PORTFOLIO_DATA.filter((project) => project.category === selectedCategory);

  return (
    <section 
      id="portfolio" 
      className="relative py-24 bg-[#020204] overflow-hidden"
    >
      {/* Background static grid for alignment feel */}
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.25] pointer-events-none" />
      
      {/* Glow balls */}
      <div className="absolute top-1/2 right-10 w-[400px] h-[400px] bg-cyan-950/10 rounded-full blur-[90px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[400px] h-[400px] bg-purple-950/10 rounded-full blur-[90px] pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="inline-block"
          >
            <span className="text-xs font-semibold tracking-[0.25em] uppercase text-purple-400 bg-purple-950/20 px-4 py-1.5 rounded-full border border-purple-500/20">
              OUR WORK
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-6 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl"
          >
            Sleek Web Architectures In{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
              Production
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-4 text-slate-400 text-sm md:text-base leading-relaxed"
          >
            Explore our curated gallery of modern responsive applications. Each project is engineered with fluid scroll systems, high-speed performance ratings, and unique brand identities.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-3 text-xs md:text-sm font-sans text-purple-300/90 leading-relaxed font-medium bg-purple-500/5 px-4 py-2 rounded-lg border border-purple-500/10 inline-block"
          >
            These are demo projects created for portfolio purposes. Real client projects will be added as they are completed.
          </motion.p>
        </div>

        {/* Filter Tabs scrollbar for mobile, centered on desktop */}
        <div className="flex overflow-x-auto pb-4 mb-12 scrollbar-none md:justify-center gap-2 max-w-5xl mx-auto px-1">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`shrink-0 rounded-full px-5 py-2.5 font-display text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
                selectedCategory === category
                  ? "bg-gradient-to-r from-cyan-500 to-purple-600 text-white shadow-[0_0_15px_rgba(6,182,212,0.25)] scale-[1.03]"
                  : "border border-white/10 bg-white/5 text-slate-400 hover:border-white/20 hover:text-white"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid with AnimatePresence */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const isFirstOrSecond = index === 0 || index === 1;
              const hoverGlow = isFirstOrSecond ? "bento-card-glow-blue" : "bento-card-glow-purple";
              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.5 }}
                  className={`relative flex flex-col justify-between group bento-card border border-white/10 p-6 overflow-hidden ${hoverGlow}`}
                >
                  <div>
                    {/* Browser Mockup Image Alternative */}
                    <div className="relative rounded-2xl overflow-hidden aspect-video bg-black/40 border border-white/10 flex items-center justify-center p-4 mb-6">
                      {/* Glass dots */}
                      <div className="absolute top-3 left-3 flex gap-1.5 z-20">
                        <div className="w-2 h-2 rounded-full bg-red-500/50" />
                        <div className="w-2 h-2 rounded-full bg-yellow-500/50" />
                        <div className="w-2 h-2 rounded-full bg-green-500/50" />
                      </div>
                      
                      {/* Demo Project Badge */}
                      <span className="absolute top-3 right-3 text-[9px] font-mono tracking-widest font-semibold text-purple-300 bg-purple-950/50 backdrop-blur-md px-2.5 py-1 rounded-md border border-purple-500/30 z-20">
                        Demo Project
                      </span>
                      
                      {/* Dynamic wireframe design in mockup */}
                      <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-10 group-hover:opacity-20 transition-opacity duration-300`} />
                      <div className="absolute inset-0 bg-grid-pattern opacity-[0.1] group-hover:opacity-[0.2] transition-opacity duration-300" />
                      
                      {/* Abstract Mini UI Wireframe drawing */}
                      <div className="relative w-full h-full rounded-xl border border-white/10 bg-[#020204]/80 p-3 flex flex-col gap-2 shadow-inner group-hover:scale-[1.02] transition-transform duration-500">
                        {/* Nav row */}
                        <div className="flex justify-between items-center pb-2 border-b border-white/5">
                          <div className="w-12 h-1 rounded bg-slate-800" />
                          <div className="flex gap-1.5">
                            <div className="w-4 h-1 rounded bg-slate-800" />
                            <div className="w-4 h-1 rounded bg-slate-800" />
                          </div>
                        </div>
                        {/* Body blocks */}
                        <div className="flex gap-2 grow items-stretch">
                          <div className="grow rounded-lg bg-white/5 border border-white/5 flex flex-col justify-center items-center p-2">
                            <div className="w-12 h-1.5 rounded bg-cyan-400/40 mb-1" />
                            <div className="w-16 h-1 rounded bg-slate-800" />
                          </div>
                          <div className="w-1/3 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center">
                            <div className="w-5 h-5 rounded-full bg-gradient-to-r from-cyan-400/20 to-purple-500/20 flex items-center justify-center">
                              <span className="text-[7px]">⚡</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      {/* Glass overlay with technology badge */}
                      <span className="absolute bottom-3 right-3 text-[9px] font-mono tracking-widest text-cyan-400 bg-cyan-950/40 px-2.5 py-1 rounded-md border border-cyan-500/20">
                        {project.category}
                      </span>
                    </div>

                    {/* Project Info */}
                    <h3 className="font-display text-xl font-bold text-white group-hover:text-cyan-400 transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-400 leading-relaxed font-sans">
                      {project.description}
                    </p>

                    {/* Technologies Tags */}
                    <div className="flex flex-wrap gap-1.5 mt-4">
                      {project.technologies.map((tech) => (
                        <span 
                          key={tech} 
                          className="text-[10px] font-mono tracking-wider text-slate-300 bg-white/5 px-2.5 py-1 rounded-full border border-white/10"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Buttons block */}
                  <div className="flex items-center gap-3 mt-6 pt-5 border-t border-white/10">
                    {project.liveUrl && project.liveUrl !== "#" ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-cyan-500 to-purple-600 px-4 py-2.5 text-xs font-bold text-white hover:shadow-[0_0_15px_rgba(6,182,212,0.4)] transition-all duration-300"
                      >
                        View Demo
                        <LucideIcon name="ExternalLink" size={12} />
                      </a>
                    ) : (
                      <button
                        disabled
                        className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full border border-white/5 bg-white/5 px-4 py-2.5 text-xs font-bold text-slate-500 cursor-not-allowed"
                        title="This demo project's live URL is coming soon"
                      >
                        Demo Coming Soon
                      </button>
                    )}
                    {project.githubUrl && project.githubUrl !== "#" ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-4 py-2.5 text-xs font-bold text-slate-300 hover:text-white hover:border-white/20 transition-all duration-300"
                      >
                        <LucideIcon name="Github" size={12} />
                        GitHub
                      </a>
                    ) : (
                      <span className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/5 bg-white/5 px-4 py-2.5 text-xs font-bold text-slate-600">
                        Code Private
                      </span>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Disclaimer Note */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <p className="text-xs text-slate-500 italic max-w-2xl mx-auto leading-relaxed">
            * Some projects shown here are conceptual/demo projects created to demonstrate design and development capabilities.
          </p>
        </motion.div>

      </div>
    </section>
  );
}
