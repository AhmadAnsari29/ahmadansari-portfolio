import { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import { Github, ArrowRight } from "lucide-react";
import { caseStudies } from "@/data/caseStudies";
import StackSection from "@/components/StackSection";
import ghlRound from "@/assets/ghl-round.webp";
import logoVesta from "@/assets/logo-vesta.webp";
import PortfolioCard from "@/components/PortfolioCard";
import ProjectDeck from "@/components/ProjectDeck";
import WebsitesShowcase from "@/components/WebsitesShowcase";
import { portfolio } from "@/data/portfolio";

const GITHUB = "https://github.com/AhmadAnsari29";
import { SEOHead } from "@/components/SEOHead";
import { faq } from "@/data/faq";

// Custom Hook for Scroll Reveal
function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    document.querySelectorAll(".reveal, .reveal-left, .reveal-right").forEach((el) => {
      observer.observe(el);
    });

    // Pause looping CSS animations in sections that are off screen
    const pauser = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.classList.toggle("is-offscreen", !e.isIntersecting)),
      { rootMargin: "200px 0px" }
    );
    document.querySelectorAll("section").forEach((el) => pauser.observe(el));

    return () => { observer.disconnect(); pauser.disconnect(); };
  }, []);
}

// Custom Hook for CountUp
function CountUp({ end, label, suffix = "" }: { end: number; label: string; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          let start = 0;
          const duration = 2000;
          const startTime = performance.now();

          const animate = (currentTime: number) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // easeOutCubic
            const easeProgress = 1 - Math.pow(1 - progress, 3);
            
            setCount(Math.floor(easeProgress * end));

            if (progress < 1) {
              requestAnimationFrame(animate);
            }
          };
          requestAnimationFrame(animate);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }
    return () => observer.disconnect();
  }, [end]);

  return (
    <div ref={ref} className="flex flex-col gap-1">
      <div className="font-display font-black text-[clamp(26px,3.5vw,44px)] text-brand-teal text-glow">
        {count}{suffix}
      </div>
      <div className="font-sans font-medium text-[10px] md:text-[12px] text-white/45 tracking-[0.06em] md:tracking-[0.1em] uppercase leading-snug">
        {label}
      </div>
    </div>
  );
}

const NAV: [string, string][] = [
  ["home", "home"],
  ["skills", "skills"],
  ["stack", "stack"],
  ["experience", "experience"],
  ["portfolio", "portfolio"],
  ["websites", "websites"],
  ["case studies", "case-studies"],
  ["projects", "projects"],
  ["contact", "contact"],
];

const LOGO = "https://images.leadconnectorhq.com/image/f_webp/q_85/r_96/u_https://assets.cdn.filesafe.space/8dmSGNhUVQTKEFw2TBdw/media/69e6ddfe2e49a6b28ac72a5f.webp";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", esc);
    window.addEventListener("scroll", close, { passive: true, once: true });
    return () => { window.removeEventListener("keydown", esc); window.removeEventListener("scroll", close); };
  }, [open]);

  return (
    <nav aria-label="Main" className={`site-nav ${scrolled ? "is-scrolled" : ""} ${open ? "is-open" : ""}`}>
      <div className="site-nav-bar">
        <a href="#home" className="site-nav-logo" aria-label="Ahmad Ansari — home" onClick={() => setOpen(false)}>
          <img src={LOGO} alt="Ahmad Ansari logo" width={34} height={34} />
          <span>ahmad<b>.</b></span>
        </a>

        <div className="site-nav-links">
          {NAV.map(([item, id]) => (
            <a key={item} href={`#${id}`}>{item}</a>
          ))}
        </div>

        <a href="https://wa.me/923159719629" target="_blank" rel="noopener noreferrer" className="site-nav-cta">Hire me</a>

        <button className="site-nav-burger" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen((v) => !v)}>
          <i /><i />
        </button>
      </div>

      <div className="site-nav-menu" hidden={!open}>
        {NAV.map(([item, id]) => (
          <a key={item} href={`#${id}`} onClick={() => setOpen(false)}>{item}</a>
        ))}
        <a href="https://wa.me/923159719629" target="_blank" rel="noopener noreferrer" className="site-nav-menu-cta">Hire me on WhatsApp</a>
      </div>
    </nav>
  );
};

const Hero = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section id="home" className="relative md:min-h-screen bg-brand-base overflow-hidden flex flex-col justify-center pt-28 md:pt-20">
      {/* Background Layers */}
      <div className="absolute inset-0 bg-black z-0"></div>

      <div className="max-w-[1280px] mx-auto px-6 w-full grid grid-cols-1 md:grid-cols-[52%_48%] gap-8 relative z-10 flex-1 items-center">
        {/* Left Content */}
        <div className="flex flex-col items-start justify-center pt-0 md:pt-0">
          <h1 className="font-display font-black text-[clamp(58px,16vw,170px)] md:text-[clamp(64px,12vw,170px)] leading-[0.85] mt-2 flex flex-col">
            <span className="text-white reveal text-glow" style={{ transitionDelay: "0s" }}>
              <span className="text-brand-teal">a</span>hmad
            </span>
            <span className="text-white reveal text-glow" style={{ transitionDelay: "0.15s" }}>
              ansar<span className="text-brand-teal">i</span>
            </span>
            <span className="sr-only"> — GoHighLevel Expert &amp; GHL Developer</span>
          </h1>

          <div className="flex flex-wrap gap-[10px] mt-4 reveal" style={{ transitionDelay: "0.3s" }}>
            <span className="bg-brand-teal/10 border border-brand-tealBorder rounded-[4px] px-[14px] py-[5px] font-sans font-semibold text-[12px] tracking-[0.12em] text-brand-teal flex items-center gap-2">
              <img src={ghlRound} alt="Logo" className="w-4 h-4 object-contain" />
              GoHighLevel Expert
            </span>
            <span className="bg-brand-teal/10 border border-brand-tealBorder rounded-[4px] px-[14px] py-[5px] font-sans font-semibold text-[12px] tracking-[0.12em] text-brand-teal">
              Full Stack Developer
            </span>
            <span className="bg-brand-teal/10 border border-brand-tealBorder rounded-[4px] px-[14px] py-[5px] font-sans font-semibold text-[12px] tracking-[0.12em] text-brand-teal">
              n8n · Make · Zapier
            </span>
            <span className="bg-brand-teal/10 border border-brand-tealBorder rounded-[4px] px-[14px] py-[5px] font-sans font-semibold text-[12px] tracking-[0.12em] text-brand-teal">
              High Level Custom Solution
            </span>
          </div>

          <p className="font-sans font-normal text-[15px] text-white/60 leading-[1.75] max-w-[500px] mt-5 reveal" style={{ transitionDelay: "0.4s" }}>
            I&apos;m a GoHighLevel expert and GHL developer with 4+ years of experience,
            working with agencies, real estate teams, lenders, contractors and local businesses
            in the USA, UK and worldwide. I build GHL websites and funnels, CRM pipelines,
            AI voice agents, A2P 10DLC approvals and automations — and connect GoHighLevel
            to anything with n8n, Make, Zapier and custom code.
          </p>

          <div className="grid grid-cols-3 gap-3 md:flex md:gap-10 mt-7 w-full md:w-auto reveal" style={{ transitionDelay: "0.5s" }}>
            <CountUp end={4} suffix="+" label="years of experience" />
            <div className="hidden md:block w-[1px] h-auto bg-brand-teal/15"></div>
            <CountUp end={50} suffix="+" label="clients worldwide" />
            <div className="hidden md:block w-[1px] h-auto bg-brand-teal/15"></div>
            <CountUp end={100} suffix="+" label="projects completed" />
          </div>
          <div className="flex flex-wrap gap-3 mt-7 reveal" style={{ transitionDelay: "0.6s" }}>
            <a href="#case-studies" className="bg-gradient-to-r from-[#c0f5ec] to-[#8edfd1] text-black font-sans font-semibold text-[14px] px-6 py-2.5 rounded-full hover:scale-105 transition-transform">View case studies</a>
            <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 border border-brand-teal/40 text-brand-teal font-sans font-semibold text-[14px] px-5 py-2.5 rounded-full hover:bg-brand-teal/10 transition-colors"><Github size={16} /> GitHub</a>
          </div>

          {/* Buttons removed as requested */}
        </div>

        {/* Right Content - Character */}
        <div className="relative w-full flex justify-center items-center pb-4 md:pb-10 mt-4 md:mt-0">
          <div className="pw-ahmad">
            <div className="pf-ahmad">
              <img 
                src="https://assets.cdn.filesafe.space/8dmSGNhUVQTKEFw2TBdw/media/69e6da3c3ea93d9dd2f5f272.webp"
                alt="Ahmad Ansari" 
                className="pi-ahmad" 
                width={650}
                height={650}
                fetchPriority="high"
                decoding="async" 
                style={{ 
                  transform: `translateY(${Math.min(scrollY * 0.04, 40)}px)`
                }}
              />
              <div className="notch-ahmad notch-bl-ahmad"></div>
              <div className="notch-ahmad notch-tr-ahmad"></div>
              
              <a href="https://wa.me/923159719629" className="si-wa-ahmad" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                <img src="https://assets.cdn.filesafe.space/8dmSGNhUVQTKEFw2TBdw/media/69e6dacded4bb7f4ed572806.webp" alt="WhatsApp" loading="lazy" />
              </a>
              <a href="https://www.linkedin.com/in/ahmad-ansari-ghl/" className="si-li-ahmad" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <img src="https://assets.cdn.filesafe.space/8dmSGNhUVQTKEFw2TBdw/media/69e6dacd2c135a8c83c2ab43.webp" alt="LinkedIn" loading="lazy" />
              </a>
              <a href="https://www.facebook.com/ahmadansarighl" className="si-fb-ahmad" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <img src="https://assets.cdn.filesafe.space/8dmSGNhUVQTKEFw2TBdw/media/69e6dacde9c57e0020f0c0eb.webp" alt="Facebook" loading="lazy" />
              </a>
              <a href="https://assets.cdn.filesafe.space/8dmSGNhUVQTKEFw2TBdw/media/6a45d45a08049c65ab71ff8c.pdf" className="si-web-ahmad" target="_blank" rel="noopener noreferrer" aria-label="Website">
                <img src="https://assets.cdn.filesafe.space/8dmSGNhUVQTKEFw2TBdw/media/69e6dacded4bb7f4ed572805.webp" alt="Website" loading="lazy" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Marquee */}
      <div className="w-full overflow-hidden flex items-center z-20 py-6 md:py-10 mt-4 md:mt-12 bg-transparent">
        <div className="flex whitespace-nowrap animate-marquee w-max" style={{ animationDuration: '20s' }}>
          {[...Array(2)].map((_, i) => (
            <span key={i} className="font-space font-bold text-[30px] md:text-[52px] text-[#444] px-4">
              FUNNEL & WEBSITE DESIGNER ✱ AUTOMATION EXPERT ✱ N8N · MAKE · ZAPIER ✱ FULL STACK DEVELOPER ✱ A2P 10 DLC EXPERT ✱ ONBOARDING CLIENTS ✱ AI AGENTS ✱ CHATBOTS & SUPPORT ✱ CUSTOMIZED DASHBOARDS ✱ CLIENT PORTALS ✱ MEMBERSHIPS ✱ CUSTOM CODING SOLUTIONS ✱ THIRD PARTY INTEGRATIONS ✱&nbsp;
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

const Skills = () => {
  return (
    <section id="skills" className="bg-brand-base py-[64px] md:py-[100px] relative">
      <div className="max-w-[1100px] mx-auto px-6">
        <div className="text-center mb-16 reveal">
          <h2 className="font-display font-black text-[clamp(44px,12vw,170px)] text-glow leading-none lowercase">
            <span className="text-white">s</span>
            <span className="text-brand-teal">kill</span>
            <span className="text-white">s</span>
          </h2>
          <p className="font-sans font-medium text-[13px] text-white/40 tracking-[0.2em] mt-2 uppercase">
            what i bring to the table
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">
          {/* Left Column */}
          <div className="reveal-left">
            <h3 className="font-sans font-medium text-[20px] text-white mb-8 flex items-center">
              <span className="text-brand-teal mr-1">+</span>Additional //
            </h3>
            
            <div className="flex flex-col gap-6">
              {[
                { title: "Graphic Designing", img: "https://assets.cdn.filesafe.space/8dmSGNhUVQTKEFw2TBdw/media/69e6db932e49a6b28ac6d28e.webp" },
                { title: "Web Development", img: "https://assets.cdn.filesafe.space/8dmSGNhUVQTKEFw2TBdw/media/69e6db93571cca8e9553a3a8.webp" },
                { title: "Third Party Integrations", img: "https://assets.cdn.filesafe.space/8dmSGNhUVQTKEFw2TBdw/media/69e6db93c56ad27908519651.webp" },
                { title: "Vibe Coding", img: "https://assets.cdn.filesafe.space/8dmSGNhUVQTKEFw2TBdw/media/69e6db93c56ad27908519650.webp" },
                { title: "Ai Cloud Base Softwares", img: "https://assets.cdn.filesafe.space/8dmSGNhUVQTKEFw2TBdw/media/69e6db932e49a6b28ac6d28d.webp" },
              ].map((group, i) => (
                <div key={i} className="group reveal-left bg-[#080808] rounded-[16px] p-6 transition-all duration-300 hover:scale-[1.05] hover:shadow-[0_20px_60px_rgba(0,0,0,0.9)] border border-white/5 hover:border-brand-teal/30 hover:z-10 relative" style={{ transitionDelay: `${i * 0.1}s` }}>
                  <div className="flex flex-col gap-5">
                    <div className="flex items-center gap-3">
                      <div className="w-[8px] h-[8px] rounded-full bg-brand-teal animate-blink-dot shadow-[0_0_12px_rgba(0,229,200,0.8)]"></div>
                      <span className="font-sans font-semibold text-[17px] text-white">{group.title}</span>
                    </div>
                    <div className="pl-6">
                      <img src={group.img} alt={group.title} loading="lazy" decoding="async" className="w-[300px] max-w-full h-auto object-contain drop-shadow-xl" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column */}
          <div className="reveal-right">
            <div className="flex items-center justify-center md:justify-start gap-2 mb-8">
              <img 
                src="https://assets.cdn.filesafe.space/8dmSGNhUVQTKEFw2TBdw/media/690d4a0c9074e631028d1d96.webp" 
                alt="HighLevel" 
                loading="lazy"
                className="w-[200px] h-auto object-contain"
              />
            </div>
            
            <div className="flex flex-col gap-3">
              {[
                "Funnel & Website Designing",
                "Workflow & Automation Development",
                "A2P Messaging Compliance & Verification",
                "Forms Calendar & Survey Builder",
                "Subaccount & Agency Management",
                "Domain Integrations",
                "Ai Agents",
                "Training Chatbots",
                "Dashboard Customization",
                "Client Onboarding & Support",
                "Memberships , Courses , Stores & Client Portal Builder"
              ].map((skill, i) => (
                <div 
                  key={i}
                  className="group reveal flex items-center gap-4 bg-[#080808] rounded-[12px] p-4 transition-all duration-300 hover:scale-[1.05] hover:shadow-[0_20px_40px_rgba(0,0,0,0.9)] border border-white/5 hover:border-brand-teal/30 hover:z-10 relative"
                  style={{ transitionDelay: `${i * 0.05}s` }}
                >
                  <div className="w-[8px] h-[8px] rounded-full bg-brand-teal animate-blink-dot shadow-[0_0_12px_rgba(0,229,200,0.8)] shrink-0"></div>
                  <span className="font-sans font-medium text-[16px] text-white/90 group-hover:text-white transition-colors">{skill}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Experience = () => {
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -4;
    const rotateY = ((x - centerX) / centerX) * 4;
    
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)';
  };

  const experiences: { logo: string; icon?: string; role: string; company: string; bullets: string[]; featured?: boolean }[] = [
    {
      logo: "https://images.leadconnectorhq.com/image/f_webp/q_80/r_640/u_https://assets.cdn.filesafe.space/oZesdjVm5yaXbboTc9Iw/media/6a719f136250be37c92b26aa.png",
      role: "AI Caller Expert & n8n Automation Specialist",
      company: "genius ai system",
      bullets: [
        "Built AI voice agents that call new leads, book appointments, send reminders and recover no-shows inside GoHighLevel.",
        "Designed the n8n automations and GHL workflows that connect the platform's funnels, CRM and AI agents end to end."
      ]
    },
    {
      logo: "https://images.leadconnectorhq.com/image/f_webp/q_80/r_640/u_https://assets.cdn.filesafe.space/LjuJrrMcx508PdgrYGy0/media/6abe957c10ee4f155619eaed.png",
      role: "Digital Marketing Director",
      company: "free franchise broker",
      featured: true,
      bullets: [
        "Lead the brand's digital presence: rebuilt the website in GoHighLevel and manage funnels, forms and tracking.",
        "Run the lead nurture engine — email and SMS touch-point sequences plus a testimonial collection system."
      ]
    },
    {
      logo: "https://images.leadconnectorhq.com/image/f_webp/q_80/r_640/u_https://assets.cdn.filesafe.space/CtNyjb5R5bXQKgh1QxT6/media/6a05bb984e8ffebce781554e.png",
      role: "Personal Assistant & Technical Implementation Expert",
      company: "marong analytica",
      bullets: [
        "Work directly with the founder as technical right hand — scoping client projects, proposals and delivery plans.",
        "Lead implementation of CRM, WhatsApp automation, websites and portals for clients, including the Bigist teller portal."
      ]
    },
    {
      logo: "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/5p0Qqk22JikfvVYdQsBY/media/5f4fa7dd-7089-4079-95fc-d3f3aa2990e0.png",
      role: "Senior CRM Expert",
      company: "rozi academy",
      bullets: [
        "I Worked As GHL Funnel & Website Designer in Various Foreign Companies Of GHL.",
        "Collaborated with cross-functional teams to customize GHL campaigns tailored to niche markets, resulting in a 40% increase in engagement."
      ]
    },
    {
      logo: "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/8dmSGNhUVQTKEFw2TBdw/media/690d4a0c1aab9376f2303196.webp",
      role: "A2P & Automation Expert",
      company: "hl hub solutions",
      bullets: [
        "I Designed and maintained high-performing sales funnels, landing pages, and nurturing sequences that doubled pipeline velocity.",
        "Trained and mentored junior staff in GHL best practices and advanced features, improving team-wide productivity by 60%."
      ]
    },
    {
      logo: "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/8dmSGNhUVQTKEFw2TBdw/media/690d4a0c9074e61d4a8d1d95.webp",
      role: "Senior Javascript Developer",
      company: "devtrest",
      bullets: [
        "I Developed custom JavaScript solutions to enhance GoHighLevel functionality and third-party API integrations.",
        "Automated client workflows and systems, reducing manual workload and increasing operational efficiency by 50%."
      ]
    },
    {
      logo: "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/8dmSGNhUVQTKEFw2TBdw/media/690d4a0c006d900868139a7d.webp",
      role: "GHL Expert & SaaS Setup Specialist",
      company: "auroxa tech",
      bullets: [
        "Implemented full SaaS setups, CRM automations, and AI chatbot systems for client acquisition and retention.",
        "Designed and launched responsive websites and funnels that improved user experience and conversion rates by 45%."
      ]
    },
    {
      logo: "",
      icon: "⚡",
      role: "Automation Developer · n8n, Make & Zapier",
      company: "freelance",
      bullets: [
        "Built n8n servers that connect GoHighLevel to outside APIs, including a mortgage pricing engine that quotes leads automatically.",
        "Created Make and Zapier scenarios that sync CRMs, forms, payments, sheets and social leads into GHL with webhooks and custom fields."
      ]
    },
    {
      logo: "",
      icon: "</>",
      role: "Full Stack Developer",
      company: "freelance",
      bullets: [
        "Build custom websites, portals and dashboards with React, Next.js, TypeScript, Tailwind CSS and Supabase, deployed on Vercel.",
        "Embed custom apps inside GoHighLevel, write custom JavaScript and API integrations, and ship SEO-ready sites from GitHub."
      ]
    }
  ];

  return (
    <section id="experience" className="bg-brand-layer2 py-[64px] md:py-[100px] relative">
      <div className="max-w-[1320px] mx-auto px-6">
        <div className="text-center mb-16 reveal">
          <h2 className="font-display font-black text-[clamp(44px,12vw,170px)] text-glow leading-none lowercase">
            <span className="text-brand-teal">ex</span>
            <span className="text-white">perience</span>
          </h2>
          <p className="font-sans font-normal text-[14px] text-white/40 mt-2">
            places i&apos;ve worked & built impact
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6 items-stretch">
          {experiences.map((exp, i) => (
            <div 
              key={i}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className={`group relative rounded-[24px] p-6 md:p-8 overflow-hidden transition-all duration-300 ease-out hover:scale-[1.02] reveal flex flex-col items-center text-center h-full border ${
                exp.featured 
                  ? 'bg-gradient-to-br from-[#3b8d81] to-[#7be6d4] shadow-[0_0_40px_rgba(0,229,200,0.2)] border-transparent' 
                  : 'card-gradient border-brand-teal/30 shadow-[0_0_30px_rgba(0,229,200,0.1)] hover:border-brand-teal/60 hover:shadow-[0_0_40px_rgba(0,229,200,0.2)]'
              }`}
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              {exp.logo ? (
                <div className={`mb-6 flex items-center justify-center ${exp.featured ? "bg-[#0b1220] rounded-[14px] px-5 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.35)]" : ""}`}>
                  <img src={exp.logo} alt={exp.company} loading="lazy" decoding="async" className={`${exp.featured ? "h-[34px]" : "h-[50px]"} max-w-[200px] object-contain`} />
                </div>
              ) : (
                <div className="h-[50px] min-w-[50px] px-3 rounded-full border border-brand-teal/40 flex items-center justify-center font-display font-black text-[18px] text-brand-teal mb-6">{exp.icon}</div>
              )}
              <h3 className={`font-display font-bold text-[21px] md:text-[23px] lowercase leading-tight mb-3 ${exp.featured ? 'text-black' : 'text-brand-teal'}`}>{exp.company}</h3>
              <p className={`font-sans font-bold text-[15px] mb-6 min-h-[44px] flex items-center ${exp.featured ? 'text-black/90' : 'text-white'}`}>{exp.role}</p>
              
              <ul className="flex flex-col gap-4 text-left w-full mt-auto">
                {exp.bullets.map((bullet, j) => (
                  <li key={j} className="flex items-start gap-3">
                    <div className={`w-[6px] h-[6px] rounded-full mt-2.5 shrink-0 ${exp.featured ? 'bg-black' : 'bg-brand-teal'}`}></div>
                    <span className={`font-sans font-normal text-[14.5px] leading-[1.6] ${exp.featured ? 'text-black/90' : 'text-white/80'}`}>
                      {bullet}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Clients = () => {
  const logosRow1 = [
    logoVesta,
    "https://images.leadconnectorhq.com/image/f_webp/q_80/r_640/u_https://assets.cdn.filesafe.space/oZesdjVm5yaXbboTc9Iw/media/6a719f136250be37c92b26aa.png",
    "https://images.leadconnectorhq.com/image/f_webp/q_80/r_640/u_https://assets.cdn.filesafe.space/LjuJrrMcx508PdgrYGy0/media/6abe957c10ee4f155619eaed.png",
    "https://images.leadconnectorhq.com/image/f_webp/q_80/r_640/u_https://assets.cdn.filesafe.space/8dmSGNhUVQTKEFw2TBdw/media/6a4e4962ac2f159bb05e1641.png",
    "https://images.leadconnectorhq.com/image/f_webp/q_80/r_640/u_https://assets.cdn.filesafe.space/8dmSGNhUVQTKEFw2TBdw/media/6a4e49614ddb4a8e58cfd8d2.png",
    "https://images.leadconnectorhq.com/image/f_webp/q_80/r_640/u_https://assets.cdn.filesafe.space/8dmSGNhUVQTKEFw2TBdw/media/6a4e49604fbc0a890623b27f.png",
    "https://images.leadconnectorhq.com/image/f_webp/q_80/r_640/u_https://assets.cdn.filesafe.space/8dmSGNhUVQTKEFw2TBdw/media/6a4e49604ddb4a8e58cfd8ac.png",
    "https://images.leadconnectorhq.com/image/f_webp/q_80/r_640/u_https://assets.cdn.filesafe.space/8dmSGNhUVQTKEFw2TBdw/media/6a4e496048f337357205d8b3.png",
    "https://images.leadconnectorhq.com/image/f_webp/q_80/r_640/u_https://assets.cdn.filesafe.space/8dmSGNhUVQTKEFw2TBdw/media/6a4e4960ac2f159bb05e161c.png",
    "https://images.leadconnectorhq.com/image/f_webp/q_80/r_640/u_https://assets.cdn.filesafe.space/8dmSGNhUVQTKEFw2TBdw/media/6a4e49604fbc0a890623b271.png",
    "https://images.leadconnectorhq.com/image/f_webp/q_80/r_640/u_https://assets.cdn.filesafe.space/8dmSGNhUVQTKEFw2TBdw/media/6a4e495dac2f159bb05e15f4.png",
    "https://images.leadconnectorhq.com/image/f_webp/q_80/r_640/u_https://assets.cdn.filesafe.space/8dmSGNhUVQTKEFw2TBdw/media/6a4e495eadefd85d72bef4ce.png"
  ];

  const logosRow2 = [
    "https://images.leadconnectorhq.com/image/f_webp/q_80/r_640/u_https://vibe.filesafe.space/1796056983962021301/attachments/9792ef8f-1d23-41e8-b30e-f3141e62d345.png",
    "https://images.leadconnectorhq.com/image/f_webp/q_80/r_640/u_https://assets.cdn.filesafe.space/CtNyjb5R5bXQKgh1QxT6/media/6a05bb984e8ffebce781554e.png",
    "https://speakai.ai/brand/speakai-logo.svg",
    "https://0fa31a16.delivery.rocketcdn.me/wp-content/uploads/2026/03/Digital-Fastlane-logo-1920-x-724-px.png",
    "https://images.leadconnectorhq.com/image/f_webp/q_80/r_640/u_https://assets.cdn.filesafe.space/8dmSGNhUVQTKEFw2TBdw/media/6a4e495e8b929b11f2d8f24f.png",
    "https://images.leadconnectorhq.com/image/f_webp/q_80/r_640/u_https://assets.cdn.filesafe.space/8dmSGNhUVQTKEFw2TBdw/media/6a4e495d46e5b517c502f5b1.png",
    "https://images.leadconnectorhq.com/image/f_webp/q_80/r_640/u_https://assets.cdn.filesafe.space/8dmSGNhUVQTKEFw2TBdw/media/6a4e495d4fbc0a890623b263.png",
    "https://images.leadconnectorhq.com/image/f_webp/q_80/r_640/u_https://assets.cdn.filesafe.space/8dmSGNhUVQTKEFw2TBdw/media/6a4e495beada8c1f45559a75.png",
    "https://images.leadconnectorhq.com/image/f_webp/q_80/r_640/u_https://assets.cdn.filesafe.space/8dmSGNhUVQTKEFw2TBdw/media/6a4e495b4ddb4a8e58cfd82d.png",
    "https://images.leadconnectorhq.com/image/f_webp/q_80/r_640/u_https://assets.cdn.filesafe.space/8dmSGNhUVQTKEFw2TBdw/media/6a4e495a8b929b11f2d8f225.png",
    "https://images.leadconnectorhq.com/image/f_webp/q_80/r_640/u_https://assets.cdn.filesafe.space/8dmSGNhUVQTKEFw2TBdw/media/6a4e495b4ddb4a8e58cfd829.png",
    "https://images.leadconnectorhq.com/image/f_webp/q_80/r_640/u_https://assets.cdn.filesafe.space/8dmSGNhUVQTKEFw2TBdw/media/6a4e495b708c41d4dfec109f.png"
  ];

  // Logos with white artwork stay on a dark card so they remain readable
  const LIGHT_LOGOS = ["Digital-Fastlane-logo", "6a4e49614ddb4a8e58cfd8d2", "6a719f136250be37c92b26aa", "6abe957c10ee4f155619eaed", "6a05bb984e8ffebce781554e", "6a4e495dac2f159bb05e15f4", "6a4e495d4fbc0a890623b263", "6a4e495b4ddb4a8e58cfd82d"];
  const renderLogoCard = (url: string, key: string | number) => {
    const dark = LIGHT_LOGOS.some((id) => url.includes(id));
    return (
      <div
        key={key}
        className={`group mx-2 md:mx-4 rounded-[18px] md:rounded-[24px] w-[190px] h-[100px] md:w-[300px] md:h-[150px] flex items-center justify-center p-5 md:p-8 transition-all duration-300 shrink-0 hover:-translate-y-1 hover:shadow-[0_0_35px_rgba(0,229,200,0.35)] ${
          dark ? "bg-[#101418] border border-white/15" : "bg-white border border-white"
        }`}
      >
        <img src={url} alt="Client logo" loading="lazy" decoding="async" className="object-contain w-full h-full max-h-[80px] transition-transform duration-300 group-hover:scale-105" />
      </div>
    );
  };

  return (
    <section className="bg-brand-base py-[80px] border-y border-white/5 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-6 mb-12 text-center reveal">
        <h2 className="font-display font-bold text-[clamp(28px,4vw,40px)] text-white lowercase">
          trusted by global <span className="text-brand-teal text-glow">brands</span>
        </h2>
        <p className="font-sans text-[14px] text-white/40 mt-2 uppercase tracking-widest">
          businesses i&apos;ve scaled with custom solutions
        </p>
      </div>

      <div className="w-full relative flex flex-col gap-4 md:gap-8">
        <div className="absolute left-0 top-0 bottom-0 w-[40px] md:w-[150px] bg-gradient-to-r from-brand-base to-transparent z-10 pointer-events-none"></div>
        <div className="absolute right-0 top-0 bottom-0 w-[40px] md:w-[150px] bg-gradient-to-l from-brand-base to-transparent z-10 pointer-events-none"></div>

        {/* Row 1 - Moves Left */}
        <div className="flex w-max animate-marquee" style={{ animationDuration: '40s' }}>
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex">
              {logosRow1.map((url, j) => renderLogoCard(url, `${i}-${j}`))}
            </div>
          ))}
        </div>

        {/* Row 2 - Moves Right */}
        <div className="flex w-max animate-marquee-reverse" style={{ animationDuration: '40s' }}>
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex">
              {logosRow2.map((url, j) => renderLogoCard(url, `${i}-${j}`))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CaseStudies = () => {
  return (
    <section id="case-studies" className="bg-brand-layer2 py-[64px] md:py-[100px] relative">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="mb-10 md:mb-14 reveal">
          <p className="font-sans font-medium text-[12px] text-white/35 tracking-[0.3em] uppercase mb-2">// featured builds</p>
          <h2 className="font-display font-black text-[clamp(40px,9vw,120px)] text-glow leading-none lowercase">
            <span className="text-brand-teal">case </span>
            <span className="text-white">studies</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {caseStudies.map((c, i) => (
            <Link
              to={`/case-studies/${c.slug}`}
              data-cursor="READ"
              key={c.slug}
              className="group reveal flex flex-col bg-black border border-brand-teal/25 rounded-[22px] overflow-hidden shadow-[0_0_30px_rgba(0,229,200,0.08)] hover:border-brand-teal/60 hover:-translate-y-2 hover:shadow-[0_0_40px_rgba(0,229,200,0.2)] transition-all duration-300"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="aspect-[16/10] overflow-hidden bg-[#111]">
                <img src={c.cover} alt={`${c.client} project screenshot`} loading="lazy" decoding="async" className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.05]" />
              </div>
              <div className="p-6 flex flex-col flex-1">
                <p className="font-sans text-[11px] text-brand-teal tracking-[0.2em] uppercase mb-2">{c.client}</p>
                <h3 className="font-display font-bold text-[20px] text-white lowercase mb-3">{c.title}</h3>
                <p className="font-sans text-[14px] text-white/60 leading-[1.65] mb-5 flex-1">{c.summary}</p>
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {c.stack.slice(0, 4).map((s) => (
                    <span key={s} className="font-sans text-[11px] text-white/70 border border-white/10 rounded-full px-2.5 py-1">{s}</span>
                  ))}
                </div>
                <span className="flex items-center gap-2 font-display font-bold text-[13px] text-brand-teal lowercase tracking-wider">
                  view case study <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

const FeaturedBuilds = () => (
  <section id="portfolio" className="bg-black py-[64px] md:py-[100px] border-t border-white/5">
    <div className="max-w-[1200px] mx-auto px-5 md:px-6">
      <div className="text-center mb-10 md:mb-14 reveal">
        <h2 className="font-display font-black text-[clamp(44px,12vw,170px)] text-glow leading-none lowercase">
          <span className="text-brand-teal">port</span>
          <span className="text-white">folio</span>
        </h2>
        <p className="font-sans font-medium text-[12px] md:text-[13px] text-white/45 tracking-[0.2em] mt-2 uppercase">
          live portals, websites & systems
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
        {portfolio.filter((p) => p.featured).map((p) => (
          <PortfolioCard key={p.name} item={p} big />
        ))}
      </div>
      <div className="mt-10 flex justify-center reveal">
        <Link
          to="/portfolio"
          className="inline-flex items-center gap-2 bg-brand-teal text-black font-display font-bold text-[13px] tracking-wider rounded-full px-7 py-3.5 hover:shadow-[0_0_40px_rgba(0,229,200,0.5)] transition-shadow"
        >
          VIEW ALL BUILDS <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  </section>
);

const Projects = () => {

  return (
    <section id="projects" className="bg-brand-base py-[64px] md:py-[100px] relative overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="text-center mb-10 reveal">
          <h2 className="font-display font-black text-[clamp(44px,12vw,170px)] text-glow leading-none lowercase">
            <span className="text-brand-teal">pro</span>
            <span className="text-white">jects</span>
          </h2>
        </div>

        <p className="text-center font-sans text-[13px] md:text-[14px] text-white/45 tracking-[0.2em] uppercase -mt-4 mb-6 md:mb-10 reveal">what i build — swipe or click a card</p>
        <ProjectDeck />
      </div>
    </section>
  );
};

const Process = () => {
  return (
    <section id="process" className="bg-brand-layer2 py-[64px] md:py-[100px] relative">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="mb-16 reveal">
          <p className="font-sans font-medium text-[12px] text-white/35 tracking-[0.3em] uppercase mb-2">
            // process
          </p>
          <h2 className="font-display font-black text-[clamp(44px,12vw,170px)] text-glow leading-none lowercase">
            <span className="text-brand-teal">dev</span>
            <span className="text-white">elopment</span>
          </h2>
        </div>

        <div className="relative flex flex-col md:flex-row gap-6 items-stretch">
          {[
            {
              num: "01",
              title: "plan & architect",
              desc: "Before writing a single line of code, I dive deep into understanding the project goals, user needs, and technical constraints."
            },
            {
              num: "02",
              title: "build & develop",
              desc: "I build clean, user-friendly funnels and websites that align with your business goals—designed to guide visitors smoothly and drive results."
            },
            {
              num: "03",
              title: "launch & support",
              desc: "I also provide post-launch monitoring, performance optimization, and ongoing iteration support to keep your business growing."
            }
          ].map((step, i) => (
            <div 
              key={i}
              className={`flex-1 rounded-[24px] p-8 md:p-[50px_40px] relative z-10 transition-all duration-300 hover:-translate-y-[6px] reveal border-[2px] ${
                i === 1 
                  ? 'bg-gradient-to-b from-[#8edfd1] to-[#60bba9] border-transparent shadow-[0_0_40px_rgba(0,229,200,0.2)]' 
                  : 'bg-black border-brand-teal shadow-[0_0_30px_rgba(0,229,200,0.1)] hover:shadow-[0_0_40px_rgba(0,229,200,0.2)]'
              }`}
              style={{ transitionDelay: `${i * 0.15}s` }}
            >
              <div className={`font-serif text-[64px] md:text-[100px] leading-none mb-4 md:mb-6 font-bold tracking-tight ${i === 1 ? 'text-black' : 'text-[#a8f0e5]'}`}>
                {step.num}
              </div>
              <h3 className={`font-display font-bold text-[24px] lowercase mb-4 ${i === 1 ? 'text-black' : 'text-white'}`}>
                {step.title}
              </h3>
              <p className={`font-sans font-normal text-[15px] leading-[1.6] ${i === 1 ? 'text-black/90' : 'text-white/80'}`}>
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FAQ = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  return (
    <section id="faq" className="bg-black py-[64px] md:py-[100px] relative">
      <div className="max-w-[920px] mx-auto px-6">
        <div className="mb-10 md:mb-14 reveal">
          <p className="font-sans font-medium text-[12px] text-white/35 tracking-[0.3em] uppercase mb-2">// faq</p>
          <h2 className="font-display font-black text-[clamp(40px,9vw,110px)] text-glow leading-none lowercase">
            <span className="text-brand-teal">hiring</span> <span className="text-white">a ghl expert</span>
          </h2>
          <p className="font-sans text-[15px] text-white/55 mt-4 max-w-[620px]">Common questions about working with me as your GoHighLevel developer.</p>
        </div>
        <div className="flex flex-col gap-3">
          {faq.map((f, i) => {
            const open = openIdx === i;
            return (
              <div key={f.q} className={`faq-item reveal ${open ? "is-open" : ""}`} style={{ transitionDelay: `${Math.min(i, 5) * 0.05}s` }}>
                <button className="faq-q" aria-expanded={open} onClick={() => setOpenIdx(open ? null : i)}>
                  <h3>{f.q}</h3>
                  <span className="faq-icon" aria-hidden />
                </button>
                <div className="faq-a"><div><p>{f.a}</p></div></div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="bg-black py-[64px] md:py-[100px] relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[90vw] md:w-[800px] h-[600px] soft-glow rounded-full pointer-events-none z-0"></div>

      <div className="max-w-[800px] mx-auto px-6 relative z-10 text-center">
        <h2 className="font-display font-black text-[clamp(36px,5vw,64px)] leading-[1.2] lowercase reveal">
          <span className="text-white">ready to take your</span><br />
          <span className="text-brand-teal text-glow">idea</span>
          <span className="text-white"> to the next</span><br />
          <span className="text-white">level ?</span>
        </h2>
        
        <div className="bg-black border-[2px] border-brand-teal/60 rounded-[24px] p-7 md:p-[40px] max-w-[400px] mx-auto mt-12 shadow-[0_0_40px_rgba(0,229,200,0.2)] flex flex-col items-center reveal" style={{ transitionDelay: "0.2s" }}>
          
          <img 
            src="https://images.leadconnectorhq.com/image/f_webp/q_80/r_640/u_https://vibe.filesafe.space/1782961983792147757/attachments/29c122cc-5434-4a16-a5e6-f1682958d6aa.png" 
            alt="WhatsApp QR Code"
            loading="lazy"
            className="w-[200px] h-[200px] object-contain mb-6 bg-white rounded-[16px] p-2"
          />
          
          <h3 className="font-display font-medium text-[18px] text-brand-teal mb-3 lowercase tracking-wide">
            chat on whatsapp
          </h3>
          
          <p className="font-sans font-normal text-[13px] text-white/70 text-center mb-8 leading-relaxed">
            Scan with your phone or click below<br/>to start chatting directly on WhatsApp.
          </p>
          
          <a 
            href="https://wa.me/923159719629" 
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-gradient-to-r from-[#c0f5ec] to-[#8edfd1] text-black font-sans font-semibold text-[15px] px-[32px] py-[12px] rounded-full hover:scale-105 transition-transform w-full max-w-[280px]"
          >
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
            </svg>
            Open Whatsapp Chat
          </a>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <div className="w-full relative py-16 flex justify-center bg-black overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] md:w-[800px] h-[400px] soft-glow rounded-full pointer-events-none z-0"></div>
      
      <footer className="w-[90%] md:w-[80%] max-w-[1200px] bg-[#0b0f0f] border border-white/10 rounded-[24px] md:rounded-[32px] p-7 md:p-12 relative z-10 shadow-[0_4px_30px_rgba(0,0,0,0.1)] transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_20px_60px_rgba(0,0,0,0.8)]">
        <div className="w-full">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Left */}
            <div>
              <div className="flex items-center gap-4 mb-4">
                <img src="https://assets.cdn.filesafe.space/8dmSGNhUVQTKEFw2TBdw/media/69e6ddfe2e49a6b28ac72a5f.webp" alt="Ahmad Ansari" loading="lazy" className="w-12 h-12 rounded-full object-cover border border-brand-teal/50" />
                <h3 className="font-display font-bold text-[18px] text-brand-teal lowercase">ahmad ansari</h3>
              </div>
              <p className="font-sans font-normal text-[13px] text-white/35 mt-2">
                GoHighLevel Expert · Multan, Pakistan
              </p>
              <a href="mailto:lloomasi22@gmail.com" className="font-sans font-normal text-[13px] text-white/45 hover:text-brand-teal transition-colors block mt-1">
                lloomasi22@gmail.com
              </a>
            </div>

            {/* Center */}
            <div>
              <h4 className="font-sans font-bold text-[11px] text-white/30 tracking-[0.3em] mb-4">QUICK LINKS</h4>
              <div className="flex flex-col gap-2">
                {["home", "case studies", "projects", "skills", "contact"].map((link) => (
                  <a key={link} href={`#${link === 'case studies' ? 'case-studies' : link}`} className="font-sans font-normal text-[13px] text-white/50 hover:text-brand-teal transition-colors w-fit">
                    {link}
                  </a>
                ))}
              </div>
            </div>

            {/* Right */}
            <div>
              <h4 className="font-sans font-bold text-[11px] text-white/30 tracking-[0.3em] mb-4">SOCIAL LINKS</h4>
              <div className="flex flex-col gap-2">
                <a href="https://www.linkedin.com/in/ahmad-ansari-ghl/" target="_blank" rel="noopener noreferrer" className="font-sans font-normal text-[13px] text-white/50 hover:text-brand-teal transition-colors w-fit">LinkedIn</a>
                <a href="https://www.facebook.com/ahmadansarighl" target="_blank" rel="noopener noreferrer" className="font-sans font-normal text-[13px] text-white/50 hover:text-brand-teal transition-colors w-fit">Facebook</a>
                <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="font-sans font-normal text-[13px] text-white/50 hover:text-brand-teal transition-colors w-fit">GitHub</a>
                <a href="tel:+923159719629" className="font-sans font-normal text-[13px] text-white/50 hover:text-brand-teal transition-colors w-fit flex items-center gap-2">
                  WhatsApp: +92 315 9719629
                </a>
                <a href="tel:+923001239629" className="font-sans font-normal text-[13px] text-white/50 hover:text-brand-teal transition-colors w-fit flex items-center gap-2">
                  WhatsApp: +92 300 1239629
                </a>
              </div>
            </div>
          </div>

          <div className="h-[1px] w-full bg-white/5 my-8"></div>

          <div className="text-center">
            <p className="font-sans font-normal text-[12px] text-white/30 tracking-wide">
              © {new Date().getFullYear()} Ahmad Ansari · GoHighLevel Developer · Multan, Pakistan · Built with passion ✦
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

const WhatsAppButton = () => {
  return (
    <div className="fixed bottom-5 right-5 md:bottom-7 md:right-7 z-[9999] group flex items-center gap-3">
      {/* Tooltip */}
      <div className="bg-black border border-brand-teal/30 text-brand-teal font-sans font-semibold text-[12px] px-3.5 py-1.5 rounded-[6px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none relative">
        chat with me ✦
        <div className="absolute right-[-5px] top-1/2 -translate-y-1/2 w-2 h-2 bg-black border-r border-t border-brand-teal/30 rotate-45"></div>
      </div>

      <a 
        href="https://wa.me/923159719629" 
        target="_blank"
        rel="noopener noreferrer"
        className="relative w-[50px] h-[50px] bg-brand-teal rounded-full flex items-center justify-center shadow-[0_0_24px_rgba(0,229,200,0.55),0_8px_20px_rgba(0,0,0,0.3)] hover:scale-110 transition-transform duration-300"
      >
        <div className="absolute inset-0 rounded-full bg-brand-teal/30 animate-wa-pulse z-[-1]"></div>
        <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" className="text-white">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
        </svg>
      </a>
    </div>
  );
};

const Index = () => {
  useScrollReveal();
  useEffect(() => {
    if (window.location.hash) {
      const t = setTimeout(() => document.querySelector(window.location.hash)?.scrollIntoView(), 300);
      return () => clearTimeout(t);
    }
  }, []);

  return (
    <div className="min-h-screen bg-brand-base">
      <SEOHead
        title="GoHighLevel Expert & GHL Developer | Ahmad Ansari — Hire a GHL Specialist (Pakistan · USA · Worldwide)"
        description="Hire Ahmad Ansari, a GoHighLevel expert and GHL developer from Pakistan working with US, UK and global clients. GHL websites & funnels, CRM setup, workflow automation, Voice AI agents, A2P 10DLC approval, n8n/Make/Zapier integrations and custom dashboards — 89+ websites built."
        canonical="https://ahmadansari.tech"
        ogImage="https://assets.cdn.filesafe.space/8dmSGNhUVQTKEFw2TBdw/media/69e6da3c3ea93d9dd2f5f272.webp"
        schemaJson={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Person",
              "@id": "https://ahmadansari.tech/#ahmad",
              "name": "Ahmad Ansari",
              "jobTitle": "GoHighLevel Expert & GHL Developer",
              "url": "https://ahmadansari.tech",
              "sameAs": ["https://www.linkedin.com/in/ahmad-ansari-ghl/", "https://www.facebook.com/ahmadansarighl", GITHUB],
              "address": { "@type": "PostalAddress", "addressLocality": "Multan", "addressRegion": "Punjab", "addressCountry": "PK" },
              "knowsAbout": ["GoHighLevel", "GHL website development", "GHL funnels", "CRM automation", "GHL Voice AI agents", "Conversation AI", "A2P 10DLC", "n8n", "Make", "Zapier", "Workflow automation"]
            },
            {
              "@type": "FAQPage",
              "mainEntity": faq.map((f) => ({ "@type": "Question", "name": f.q, "acceptedAnswer": { "@type": "Answer", "text": f.a } }))
            }
          ]
        }}
      />
      <Navbar />
      <Hero />
      <Skills />
      <StackSection />
      <Experience />
      <Clients />
      <FeaturedBuilds />
      <WebsitesShowcase />
      <CaseStudies />
      <Projects />
      <Process />
      <FAQ />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Index;