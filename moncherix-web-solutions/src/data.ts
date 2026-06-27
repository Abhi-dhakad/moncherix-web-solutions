import { ServiceItem, PortfolioProject, TestimonialItem, FAQItem, ProcessStep } from "./types";

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "business-websites",
    title: "Business Websites",
    description: "High-end corporate websites designed to establish trust, capture high-quality leads, and rank highly on search engines.",
    iconName: "Briefcase",
    features: ["SEO-Optimized Codebase", "Lead Generation Forms", "CRM & Analytical Integrations", "Interactive UI Elements"],
    gradient: "from-blue-600 via-indigo-600 to-purple-600"
  },
  {
    id: "static-websites",
    title: "Static Websites",
    description: "Blazing fast, highly secure, and cost-effective websites designed specifically for high performance and clean informational presentation.",
    iconName: "Zap",
    features: ["Sub-second Load Times", "Global CDN Hosting", "Ultra-Secure Structure", "Zero-Maintenance Overhead"],
    gradient: "from-indigo-600 to-purple-600"
  },
  {
    id: "portfolio-websites",
    title: "Portfolio Websites",
    description: "Elegant, visually engaging, and responsive online showcases for designers, developers, writers, and creative professionals.",
    iconName: "User",
    features: ["Interactive Galleries", "Smooth Animations", "Downloadable Resumes", "Social Media Integration"],
    gradient: "from-purple-600 to-pink-600"
  },
  {
    id: "landing-pages",
    title: "Landing Pages",
    description: "Laser-focused, single-page sites built specifically to drive conversions, collect sign-ups, and launch products.",
    iconName: "Target",
    features: ["Compelling Above-fold UI", "A/B Testing Friendly", "Speed Optimized", "Strong CTA Architecture"],
    gradient: "from-pink-600 to-blue-600"
  },
  {
    id: "photographer-websites",
    title: "Photographer Websites",
    description: "Stunning, high-contrast digital galleries built to present your photography portfolios in breathtaking resolutions without lag.",
    iconName: "Camera",
    features: ["Lightbox Image Sliders", "Masonry Photo Grids", "Client Booking Portals", "Lazy-loaded Media Assets"],
    gradient: "from-blue-500 to-indigo-500"
  },
  {
    id: "makeup-artist-websites",
    title: "Makeup Artist Websites",
    description: "Chic and modern digital catalogs designed to show beauty styles, integrate reservation plugins, and display package details.",
    iconName: "Sparkles",
    features: ["Before/After Sliders", "Appointment Calendars", "Service Tier Rate Sheets", "Instagram Feed Sync"],
    gradient: "from-purple-500 to-pink-500"
  },
  {
    id: "tattoo-artist-websites",
    title: "Tattoo Artist Websites",
    description: "Bold, aesthetic websites featuring detailed custom galleries, booking request intake forms, and care instructions.",
    iconName: "Flame",
    features: ["Style-filtered Portfolios", "Interactive Booking Intake", "Artist Bio Timelines", "Aftercare Guides"],
    gradient: "from-pink-500 to-red-500"
  },
  {
    id: "gym-websites",
    title: "Gym & Fitness Websites",
    description: "Dynamic, energetic, and highly functional websites crafted to showcase fitness routines, pricing packages, and trainer lists.",
    iconName: "Dumbbell",
    features: ["Class Schedule Calendars", "Membership Tiers Table", "Trainer Profile Cards", "Testimonial Grid"],
    gradient: "from-blue-600 to-cyan-500"
  },
  {
    id: "cafe-websites",
    title: "Cafe & Restaurant Websites",
    description: "Mouth-watering, user-friendly digital spaces displaying rich menus, instant reservations, and quick-access location maps.",
    iconName: "Coffee",
    features: ["Digital Interactive Menu", "OpenTable / Custom Booking", "Google Maps Integration", "Social Proof Highlight"],
    gradient: "from-yellow-600 to-red-600"
  }
];

export const PORTFOLIO_DATA: PortfolioProject[] = [
  {
    id: "lavya-photography",
    title: "Lavya Photo Production",
    category: "Photography Portfolio",
    description: "A fully responsive professional portfolio website for a photographer covering Wedding, Pre-Wedding, Haldi, and Maternity services. Implemented filterable photo & video gallery with lightbox viewer and a client booking form.",
    technologies: ["HTML", "CSS", "JavaScript", "Netlify"],
    liveUrl: "https://lavya-photography.netlify.app",
    githubUrl: "https://github.com/Abhi-dhakad/lavya-photography",
    gradient: "from-cyan-900/40 to-blue-900/40",
    featured: true
  },
  {
    id: "ai-career-mentor",
    title: "AI Career Mentor",
    category: "AI Platform",
    description: "An AI-powered career guidance platform providing personalized roadmaps across multiple domains. Features integrated recommendation logic for smart, real-time suggestions.",
    technologies: ["React.js", "HTML", "CSS", "JavaScript", "Vercel"],
    liveUrl: "https://ai-carrer-mentor.vercel.app",
    githubUrl: "https://github.com/Abhi-dhakad/ai-carrer-mentor",
    gradient: "from-purple-900/40 to-indigo-900/40",
    featured: true
  },
  {
    id: "makeup-artistry",
    title: "GlowCraft Makeup Artistry",
    category: "Makeup Portfolio",
    description: "A chic, immersive digital gallery showing bridal, editorial, and event beauty makeovers. Integrates smooth visual styling catalogs and an interactive appointment reservation module.",
    technologies: ["React.js", "Vite", "Tailwind CSS", "Motion"],
    liveUrl: "https://glowcraft-makeup.netlify.app",
    githubUrl: "https://github.com/Abhi-dhakad/makeup-artistry",
    gradient: "from-pink-900/40 to-rose-950/40",
    featured: true
  },
  {
    id: "ecommerce-luxe",
    title: "Luxe Jewelry Co.",
    category: "E-Commerce",
    description: "A premium luxury jewelry storefront utilizing gorgeous glassmorphism cards, dynamic category filtering, and an integrated responsive checkout overlay.",
    technologies: ["React.js", "Tailwind CSS", "Motion", "Lucide Icons"],
    liveUrl: "#",
    githubUrl: "#",
    gradient: "from-blue-900/40 to-purple-900/40",
    featured: false
  },
  {
    id: "pulse-gym",
    title: "Pulse Fitness Hub",
    category: "Gym & Fitness",
    description: "High-octane platform featuring customizable trainer schedules, live interactive tier comparisons, and a responsive workout calculator.",
    technologies: ["React.js", "Tailwind CSS", "Lucide Icons", "Motion"],
    liveUrl: "#",
    githubUrl: "#",
    gradient: "from-purple-900/40 to-pink-900/40",
    featured: false
  },
  {
    id: "aroma-bistro",
    title: "Aroma Artisanal Bistro",
    category: "Cafe & Restaurant",
    description: "A gorgeous, sensory cafe website housing an elegant interactive digital menu with categorization tabs and an instant table-reservation module.",
    technologies: ["React.js", "Vite", "Tailwind CSS", "Motion"],
    liveUrl: "#",
    githubUrl: "#",
    gradient: "from-yellow-950/40 to-red-950/40",
    featured: false
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: 1,
    title: "Requirement Discussion",
    description: "We dive deep into your brand, business goals, competitors, and technical needs to draft a comprehensive project roadmap.",
    iconName: "MessageSquare",
    details: ["Goal Definition & Metric Mapping", "Competitor & Market Analysis", "Feature Planning & sitemap creation", "Project timeline & pricing proposal"]
  },
  {
    number: 2,
    title: "UI Design",
    description: "We craft custom, modern UI layouts with neon accents and high-fidelity wireframes that fit your brand guidelines perfectly.",
    iconName: "Palette",
    details: ["Low-fidelity conceptual wireframes", "High-fidelity mockups with neon aesthetic", "Interactive clickable layout prototypes", "Responsive design checks for all views"]
  },
  {
    number: 3,
    title: "Development",
    description: "Our developers translate designs into clean, semantic, and modular React.js code that ensures blazing fast load speeds.",
    iconName: "Code2",
    details: ["Modular component-driven architecture", "Custom Tailwind styling and animations", "Fluid responsive grid layouts", "Strict TypeScript implementation"]
  },
  {
    number: 4,
    title: "Testing",
    description: "We run a strict quality-assurance checklist covering visual rendering, page loading speeds, SEO setups, and link integrity.",
    iconName: "CheckSquare",
    details: ["Multi-browser cross-device verification", "PageSpeed insights optimizations", "Form submission and validation checks", "Accessibility and semantic HTML validation"]
  },
  {
    number: 5,
    title: "Delivery",
    description: "We configure lightning-fast global CDN hosting and handle the complete transition to production, ensuring a flawless launch.",
    iconName: "Rocket",
    details: ["Global CDN Edge caching configuration", "DNS mapping and SSL installation", "Final build production bundling", "Handover of source code repositories"]
  },
  {
    number: 6,
    title: "Support",
    description: "We remain your dedicated technological partners, offering continuous optimization advice, security updates, and custom expansions.",
    iconName: "ShieldAlert",
    details: ["Monthly system checkups & updates", "Direct WhatsApp & Email priority access", "Ongoing SEO performance tracking", "Flexible feature expansion options"]
  }
];

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: "testimonial-1",
    name: "Vikram Malhotra",
    role: "Founder",
    company: "Alpha Core Fitness",
    avatarText: "VM",
    content: "Moncherix completely transformed our online presence! The new gym website has an incredibly sleek dark theme with glowing accents. We saw a 40% boost in online membership signups within the first month. Speed and design are simply top-tier.",
    rating: 5
  },
  {
    id: "testimonial-2",
    name: "Sarah Lindqvist",
    role: "Lead Portrait Photographer",
    company: "Studio Aura",
    avatarText: "SL",
    content: "As a photographer, having a website that loads high-res assets quickly is vital. The team built an immersive, lightning-fast portfolio with stunning lazy-loaded masonry grids. Our clients constantly compliment the premium glassmorphism overlay effects.",
    rating: 5
  },
  {
    id: "testimonial-3",
    name: "Marcus Dupont",
    role: "General Manager",
    company: "Veloce Artisanal Cafe",
    avatarText: "MD",
    content: "The digital interactive menu they developed for our bistro is incredibly intuitive! It works flawlessly on phones. The integrated table booking module is simple, clean, and has drastically reduced our phone booking overhead.",
    rating: 5
  },
  {
    id: "testimonial-4",
    name: "Elena Rostova",
    role: "Creative Director",
    company: "Rostova Beauty Bar",
    avatarText: "ER",
    content: "A beautiful, premium landing page designed with pink-to-purple gradients that match our brand perfectly. The smooth entrance animations and back-to-top integrations elevate the overall browsing experience. Outstanding execution and support!",
    rating: 5
  }
];

export const FAQS_DATA: FAQItem[] = [
  {
    id: "faq-1",
    question: "How long does it take to design and launch a website?",
    answer: "Typically, landing pages and single-page portfolios take 1 to 2 weeks, while larger custom business or multi-page restaurant/gym websites take 3 to 5 weeks. This includes requirement gathering, responsive UI design, modular React development, comprehensive testing, and live delivery."
  },
  {
    id: "faq-2",
    question: "Will my website look good and function properly on mobile devices?",
    answer: "Absolutely. We employ a strict mobile-first design system utilizing Tailwind responsive breakpoints (sm, md, lg, xl). Your website will adapt fluidly to smartphones, tablets, laptops, and ultra-wide desktop monitors, preserving touch-target sizes and layouts."
  },
  {
    id: "faq-3",
    question: "Do you configure SEO (Search Engine Optimization)?",
    answer: "Yes, every website we build undergoes foundational on-page SEO styling. This includes clean semantic HTML5 markup, optimized title and description tags, fast page speeds, custom responsive image rendering, and mobile-friendly layouts, helping you rank on Google search."
  },
  {
    id: "faq-4",
    question: "Can I make changes to my website after launch?",
    answer: "Yes. Our static and business packages are built using modular, highly organized React.js and TSX code, making future expansion simple. We also offer dedicated ongoing monthly Support tiers to add new features, update copy, change galleries, or review analytics."
  },
  {
    id: "faq-5",
    question: "What do I need to provide to start development?",
    answer: "To get started, we typically need your brand assets (such as your logo and font guidelines), any copy/text you'd like to include, high-quality images of your services or portfolio work, and your design preferences. If you don't have these ready, we will help guide you through creating or selecting them during our initial Requirement Discussion step!"
  }
];
