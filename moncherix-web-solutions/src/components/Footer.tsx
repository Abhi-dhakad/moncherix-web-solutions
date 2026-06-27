import React from "react";
import { Github, Linkedin, Mail, Instagram } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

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

  const quickLinks = [
    { label: "Home", id: "home" },
    { label: "Services", id: "services" },
    { label: "Portfolio", id: "portfolio" },
    { label: "About Agency", id: "about" },
    { label: "Our Workflow", id: "process" },
    { label: "FAQ Support", id: "faq" },
    { label: "Contact Us", id: "contact" }
  ];

  const coreServices = [
    "Business Websites",
    "Static Websites",
    "Portfolio Websites",
    "Landing Pages",
    "Photographer Websites",
    "Makeup Artist Websites",
    "Tattoo Artist Websites",
    "Gym & Fitness Websites",
    "Cafe & Restaurant Websites"
  ];

  return (
    <footer className="relative bg-[#020202] border-t border-neutral-900 pt-20 pb-8 overflow-hidden">
      {/* Background neon dots */}
      <div className="absolute bottom-0 right-1/4 w-[300px] h-[300px] bg-purple-950/10 rounded-full blur-[80px] pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 pb-16">
          
          {/* Column 1 (4 cols) - Agency brand summary */}
          <div className="lg:col-span-4 flex flex-col items-start text-left">
            <a 
              href="#home" 
              onClick={(e) => handleScrollTo(e, "home")}
              className="flex items-center gap-2 mb-6 group"
            >
              <div className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-400 to-purple-600 p-[2px]">
                <div className="flex h-full w-full items-center justify-center rounded-[6px] bg-black text-xs font-bold text-cyan-400">
                  M
                </div>
              </div>
              <div className="flex flex-col">
                <span className="font-display text-base font-bold tracking-wider text-white">
                  MONCHERIX
                </span>
                <span className="font-mono text-[7px] tracking-[0.25em] text-neutral-400">
                  WEB SOLUTIONS
                </span>
              </div>
            </a>
            <p className="text-xs text-neutral-400 leading-relaxed font-sans mb-6">
              Engineering premium visual spaces, lightning-fast static solutions, and client conversion systems. We design customized responsive digital architectures matching elite corporate signatures.
            </p>
            {/* Social icons row */}
            <div className="flex items-center gap-3">
              <a 
                href="https://instagram.com/moncherix.ai___" 
                target="_blank" 
                rel="noreferrer" 
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-neutral-950 border border-neutral-900 text-neutral-400 hover:text-white hover:border-neutral-700 transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram size={14} />
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noreferrer" 
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-neutral-950 border border-neutral-900 text-neutral-400 hover:text-white hover:border-neutral-700 transition-all duration-300"
                aria-label="LinkedIn"
              >
                <Linkedin size={14} />
              </a>
              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noreferrer" 
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-neutral-950 border border-neutral-900 text-neutral-400 hover:text-white hover:border-neutral-700 transition-all duration-300"
                aria-label="GitHub Repository"
              >
                <Github size={14} />
              </a>
            </div>
          </div>

          {/* Column 2 (3 cols) - Core Services list */}
          <div className="lg:col-span-3 text-left">
            <h3 className="font-mono text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-6">
              Services Portfolio
            </h3>
            <ul className="space-y-3">
              {coreServices.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    onClick={(e) => handleScrollTo(e, "services")}
                    className="text-xs text-neutral-400 hover:text-cyan-400 transition-colors duration-300 font-sans"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 (3 cols) - Navigation quick links */}
          <div className="lg:col-span-2 text-left">
            <h3 className="font-mono text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-6">
              Quick Navigation
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => handleScrollTo(e, link.id)}
                    className="text-xs text-neutral-400 hover:text-purple-400 transition-colors duration-300 font-display font-medium tracking-wide"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 (2 cols) - Quick help links */}
          <div className="lg:col-span-3 text-left space-y-5">
            <div className="flex flex-col">
              <h3 className="font-mono text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-4">
                Requirement Consulting
              </h3>
              <p className="text-xs text-neutral-500 font-sans leading-relaxed mb-3">
                Have immediate questions about timelines or pricing sheets? Reach us instantly.
              </p>
              <div className="space-y-2">
                <a 
                  href="mailto:moncherixwebsolutions@gmail.com" 
                  className="flex items-center gap-2 text-xs text-slate-300 hover:text-cyan-400 transition-colors"
                >
                  <Mail size={12} className="text-cyan-400" />
                  moncherixwebsolutions@gmail.com
                </a>
                <a 
                  href="https://instagram.com/moncherix.ai___" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="flex items-center gap-2 text-xs text-slate-300 hover:text-purple-400 transition-colors"
                >
                  <Instagram size={12} className="text-purple-400" />
                  Instagram @moncherix.ai___
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Divider / Credits bottom row */}
        <div className="mt-12 pt-8 border-t border-neutral-900 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-neutral-500 font-sans tracking-wide">
            &copy; {currentYear} Moncherix Web Solutions. All rights reserved.
          </p>
          <div className="flex items-center gap-1 font-mono text-[9px] tracking-wider text-neutral-600">
            <span>BUILT IN REACT</span>
            <span className="text-cyan-500">•</span>
            <span>HIGH PERFORMANCE ENHANCED</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
