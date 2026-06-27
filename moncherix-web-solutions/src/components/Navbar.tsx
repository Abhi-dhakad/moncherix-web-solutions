import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ArrowRight, Instagram, Mail } from "lucide-react";

interface NavItem {
  label: string;
  id: string;
}

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems: NavItem[] = [
    { label: "Home", id: "home" },
    { label: "Services", id: "services" },
    { label: "Portfolio", id: "portfolio" },
    { label: "About", id: "about" },
    { label: "Process", id: "process" },
    { label: "FAQ", id: "faq" },
    { label: "Contact", id: "contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      // Background shift on scroll
      setIsScrolled(window.scrollY > 20);

      // Active Section Spy
      const scrollPosition = window.scrollY + 150;
      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.id);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of the navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
      setActiveSection(id);
    }
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled 
            ? "glass-nav py-3 shadow-lg" 
            : "bg-transparent py-5"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a 
              href="#home" 
              onClick={(e) => handleNavClick(e, "home")}
              className="flex items-center gap-2 group"
            >
              <div className="relative flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-400 to-purple-600 p-[2px] transition-transform duration-300 group-hover:scale-105">
                <div className="flex h-full w-full items-center justify-center rounded-[6px] bg-black text-xs font-bold text-cyan-400">
                  M
                </div>
              </div>
              <div className="flex flex-col">
                <span className="font-display text-lg font-bold tracking-wider text-white transition-colors duration-300 group-hover:text-cyan-400">
                  MONCHERIX
                </span>
                <span className="font-mono text-[7px] tracking-[0.25em] text-neutral-400">
                  WEB SOLUTIONS
                </span>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center gap-1">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => handleNavClick(e, item.id)}
                    className={`relative px-3 py-2 font-display text-sm tracking-wide transition-colors duration-300 ${
                      isActive 
                        ? "text-cyan-400 font-medium text-glow-blue" 
                        : "text-neutral-300 hover:text-white"
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <motion.div
                        layoutId="activeIndicator"
                        className="absolute bottom-0 left-3 right-3 h-[2px] bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </a>
                );
              })}
            </div>

            {/* CTA Button */}
            <div className="hidden lg:flex items-center gap-4">
              <a 
                href="mailto:moncherixwebsolutions@gmail.com"
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 border border-white/10 text-slate-300 hover:text-cyan-400 hover:border-cyan-500/30 transition-all duration-300"
                aria-label="Email Us"
              >
                <Mail size={15} />
              </a>
              <a 
                href="https://instagram.com/moncherix.ai___"
                target="_blank"
                rel="noreferrer"
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 border border-white/10 text-slate-300 hover:text-purple-400 hover:border-purple-500/30 transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram size={15} />
              </a>
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, "contact")}
                className="relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-cyan-500 to-purple-600 px-5 py-2 text-xs font-semibold text-white shadow-md transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_15px_rgba(0,229,255,0.4)]"
              >
                Get Started
                <ArrowRight size={14} />
              </a>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="inline-flex items-center justify-center rounded-md p-2 text-neutral-400 hover:bg-neutral-900 hover:text-white focus:outline-none"
                aria-label="Toggle Menu"
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Panel */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden border-t border-neutral-900 bg-[#070709]/95 backdrop-blur-xl"
            >
              <div className="space-y-1 px-4 py-4">
                {/* FIRST ELEMENT: Instagram & Email Quick Connect Logos */}
                <div className="flex items-center justify-between px-3 py-2 border-b border-white/5 mb-3 bg-white/[0.02] rounded-lg">
                  <span className="text-[10px] font-mono tracking-wider text-slate-500 uppercase">Quick Connect</span>
                  <div className="flex items-center gap-2.5">
                    <a 
                      href="mailto:moncherixwebsolutions@gmail.com"
                      className="flex h-7 w-7 items-center justify-center rounded-md bg-white/5 border border-white/10 text-slate-300 hover:text-cyan-400 hover:border-cyan-500/30 transition-all duration-300"
                      aria-label="Email Us"
                    >
                      <Mail size={13} />
                    </a>
                    <a 
                      href="https://instagram.com/moncherix.ai___"
                      target="_blank"
                      rel="noreferrer"
                      className="flex h-7 w-7 items-center justify-center rounded-md bg-white/5 border border-white/10 text-slate-300 hover:text-purple-400 hover:border-purple-500/30 transition-all duration-300"
                      aria-label="Instagram"
                    >
                      <Instagram size={13} />
                    </a>
                  </div>
                </div>

                {navItems.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={(e) => handleNavClick(e, item.id)}
                      className={`block rounded-lg px-3 py-2.5 font-display text-base font-medium transition-colors ${
                        isActive
                          ? "bg-gradient-to-r from-cyan-500/10 to-purple-500/10 text-cyan-400 border-l-2 border-cyan-400"
                          : "text-neutral-300 hover:bg-neutral-900/50 hover:text-white"
                      }`}
                    >
                      {item.label}
                    </a>
                  );
                })}
                <div className="pt-4 border-t border-neutral-900">
                  <a
                    href="#contact"
                    onClick={(e) => handleNavClick(e, "contact")}
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-cyan-500 to-purple-600 py-3 text-center text-sm font-semibold text-white shadow-md mb-3"
                  >
                    Get Started
                    <ArrowRight size={16} />
                  </a>

                  {/* LAST ELEMENT: Detailed Instagram & Email Social Row */}
                  <div className="flex flex-col gap-2 mt-4 pt-3 border-t border-white/5">
                    <a 
                      href="mailto:moncherixwebsolutions@gmail.com" 
                      className="flex items-center gap-2 text-xs text-slate-400 hover:text-white transition-colors"
                    >
                      <Mail size={12} className="text-cyan-400" />
                      moncherixwebsolutions@gmail.com
                    </a>
                    <a 
                      href="https://instagram.com/moncherix.ai___" 
                      target="_blank" 
                      rel="noreferrer" 
                      className="flex items-center gap-2 text-xs text-slate-400 hover:text-white transition-colors"
                    >
                      <Instagram size={12} className="text-purple-400" />
                      Instagram @moncherix.ai___
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}
