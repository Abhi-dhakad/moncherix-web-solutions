import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, Mail, CheckCircle, Copy, Check, Instagram } from "lucide-react";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    projectType: "Business Website",
    message: ""
  });

  const emailAddress = "moncherixwebsolutions@gmail.com";
  const instagramUrl = "https://instagram.com/moncherix.ai___";

  const copyEmail = () => {
    navigator.clipboard.writeText(emailAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setSubmitting(true);
    // Simulate premium API call
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      setFormData({ name: "", email: "", projectType: "Business Website", message: "" });
    }, 1500);
  };

  return (
    <section 
      id="contact" 
      className="relative py-24 bg-[#020204] overflow-hidden"
    >
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.2] pointer-events-none" />
      
      {/* Glow gradient nodes */}
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-cyan-950/15 rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-purple-950/15 rounded-full blur-[110px] pointer-events-none" />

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
              GET IN TOUCH
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-6 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl"
          >
            Let's Collaborate On Your{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
              Next Web Project
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-4 text-neutral-400 text-sm md:text-base leading-relaxed"
          >
            Have an idea or looking to revamp your current business space? Drop us a line below, send an email, or connect with us on Instagram. Our typical reply time is under 12 hours.
          </motion.p>
        </div>

        {/* Form and info split (2 Cols on desktop) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-6xl mx-auto">
          
          {/* Info Side (5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Email card block */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="p-6 bento-card border border-white/10 bento-card-glow-blue relative overflow-hidden group text-left"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 blur-3xl rounded-full" />
              <h3 className="font-display text-lg font-bold text-white mb-2 flex items-center gap-2">
                <span className="text-cyan-400">✉️</span> Email Channels
              </h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-sans mb-5">
                Send us your design briefs, assets, project requirements, or custom visual boards directly.
              </p>

              {/* Glowing Copy Anchor row */}
              <div className="flex items-center gap-2.5 bg-black/60 rounded-xl border border-white/5 px-4 py-3 justify-between">
                <div className="flex items-center gap-2 overflow-hidden">
                  <Mail size={14} className="text-cyan-400 shrink-0" />
                  <span className="font-mono text-[10px] md:text-xs text-white truncate">
                    {emailAddress}
                  </span>
                </div>
                <button
                  onClick={copyEmail}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-neutral-900/60 text-neutral-400 hover:text-white hover:bg-neutral-800 border border-white/10 transition-all duration-300"
                  title="Copy Email Address"
                >
                  {copied ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
                </button>
              </div>
            </motion.div>

            {/* Instagram card block */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="p-6 bento-card border border-white/10 bento-card-glow-purple relative overflow-hidden group text-left"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 blur-3xl rounded-full" />
              <h3 className="font-display text-lg font-bold text-white mb-2 flex items-center gap-2">
                <span className="text-purple-400">📸</span> Instagram Support
              </h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-sans mb-5">
                Follow us at <span className="text-purple-400 font-medium">@moncherix.ai___</span> for interactive design previews, fresh portfolios, and direct client queries.
              </p>
              <a
                href={instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-400 hover:to-purple-500 py-3.5 text-center text-xs font-bold text-white shadow-[0_0_15px_rgba(236,72,153,0.15)] hover:scale-[1.01] transition-all duration-300"
              >
                <Instagram size={14} />
                Connect on Instagram
              </a>
            </motion.div>

          </div>

          {/* Form Side (7 Cols) */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="p-8 bento-card border border-white/10 relative overflow-hidden"
            >
              <AnimatePresence mode="wait">
                {!submitted ? (
                  /* Form block */
                  <motion.form 
                    key="contact-form"
                    onSubmit={handleSubmit}
                    className="space-y-5"
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div>
                      <label htmlFor="name" className="block text-xs font-mono text-neutral-400 uppercase tracking-widest mb-2 text-left">
                        Full Name *
                      </label>
                      <input
                        id="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="John Doe"
                        className="w-full rounded-xl bg-[#020204]/60 border border-white/10 px-4 py-3.5 text-xs md:text-sm text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/30 transition-all font-sans"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-xs font-mono text-neutral-400 uppercase tracking-widest mb-2 text-left">
                        Email Address *
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="john@example.com"
                        className="w-full rounded-xl bg-[#020204]/60 border border-white/10 px-4 py-3.5 text-xs md:text-sm text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/30 transition-all font-sans"
                      />
                    </div>

                    <div>
                      <label htmlFor="projectType" className="block text-xs font-mono text-neutral-400 uppercase tracking-widest mb-2 text-left">
                        Project Type
                      </label>
                      <select
                        id="projectType"
                        value={formData.projectType}
                        onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                        className="w-full rounded-xl bg-[#020204]/60 border border-white/10 px-4 py-3.5 text-xs md:text-sm text-neutral-300 focus:outline-none focus:border-cyan-500 transition-all font-sans"
                      >
                        <option value="Business Website">Business Website</option>
                        <option value="Static Website">Static Website</option>
                        <option value="Portfolio Website">Portfolio Website</option>
                        <option value="Landing Page">Landing Page</option>
                        <option value="Photographer Website">Photographer Website</option>
                        <option value="Cafe or Restaurant Website">Cafe & Restaurant Website</option>
                        <option value="Gym & Fitness Website">Gym & Fitness Website</option>
                        <option value="Other Custom Web App">Other Custom Web App</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-xs font-mono text-neutral-400 uppercase tracking-widest mb-2 text-left">
                        Project Requirements *
                      </label>
                      <textarea
                        id="message"
                        required
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Please describe your business goals, required features, or structural timelines..."
                        className="w-full rounded-xl bg-[#020204]/60 border border-white/10 px-4 py-3.5 text-xs md:text-sm text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/30 transition-all font-sans resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-cyan-500 to-purple-600 py-4 text-xs md:text-sm font-semibold text-white shadow-md transition-all duration-300 hover:scale-[1.01] hover:shadow-[0_0_20px_rgba(0,229,255,0.35)] disabled:opacity-55"
                    >
                      {submitting ? (
                        <>
                          <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                          Processing Submission...
                        </>
                      ) : (
                        <>
                          <Send size={14} />
                          Send Message
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  /* Success Screen layout */
                  <motion.div 
                    key="success-screen"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center py-12 text-center"
                  >
                    <CheckCircle className="text-emerald-400 animate-bounce mb-5" size={48} />
                    <h3 className="font-display text-xl font-bold text-white mb-2">Message Sent Successfully!</h3>
                    <p className="text-xs text-neutral-400 max-w-sm leading-relaxed font-sans mb-6">
                      Thank you for contacting Moncherix. Our lead tech analyst will review your requirements and reach out via email within 12-24 hours.
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="rounded-full border border-neutral-800 bg-neutral-900/60 text-neutral-300 hover:text-white px-6 py-2.5 text-xs font-semibold hover:border-neutral-700 transition-all duration-300"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
