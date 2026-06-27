import { useState } from "react";
import LoadingScreen from "./components/LoadingScreen";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Portfolio from "./components/Portfolio";
import About from "./components/About";
import Process from "./components/Process";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";
import FloatingContact from "./components/FloatingContact";

export default function App() {
  const [loading, setLoading] = useState(true);

  if (loading) {
    return <LoadingScreen onComplete={() => setLoading(false)} />;
  }

  return (
    <div className="min-h-screen bg-[#020204] text-slate-100 overflow-x-hidden selection:bg-cyan-500/20 selection:text-cyan-300">
      {/* Sticky Glassmorphic Navbar */}
      <Navbar />

      {/* Main Single-View Component sections */}
      <main>
        {/* Home / Hero Section */}
        <Hero />

        {/* Services Showcase */}
        <Services />

        {/* Portfolio / Recent Works */}
        <Portfolio />

        {/* About Company / Mission / Philosophy */}
        <About />

        {/* Development Workflow & Process Stages */}
        <Process />

        {/* FAQ Accordion block */}
        <FAQ />

        {/* Contact form & channels */}
        <Contact />
      </main>

      {/* Footer bar */}
      <Footer />

      {/* Back to top float */}
      <BackToTop />

      {/* Floating quick contact widget */}
      <FloatingContact />
    </div>
  );
}
