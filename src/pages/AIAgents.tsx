import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, PhoneCall, Lock, Mic } from "lucide-react";
import { SEOHead } from "@/components/SEOHead";

type Agent = { name: string; niche: string; desc: string; url: string };

const demos: Agent[] = [
  { name: "Valley View HVAC", niche: "HVAC & home services", desc: "Inbound receptionist that answers service calls, qualifies the job and books a technician visit.", url: "https://www.innovasaleslab.com/demo-call/vallyviewhvac" },
  { name: "Sally Love", niche: "Personal brand / coaching", desc: "Voice agent that answers questions about the offer and books discovery calls.", url: "https://www.innovasaleslab.com/demo-call/sallylove" },
  { name: "Aria", niche: "General AI receptionist", desc: "Friendly front-desk agent that greets callers, answers FAQs and routes or books them.", url: "https://www.innovasaleslab.com/demo-call/aria" },
  { name: "Imagehouse Media", niche: "Marketing agency", desc: "Agency voice agent that qualifies new leads and schedules strategy calls.", url: "https://www.innovasaleslab.com/demo-call/imagehouse-media" },
  { name: "Nora — Salon Suite", niche: "Salon & beauty", desc: "Salon receptionist that handles booking questions and suite enquiries around the clock.", url: "https://www.innovasaleslab.com/demo-call/nora-salon-suite" },
];

const AIAgents = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-brand-base text-white pb-32 overflow-x-hidden">
      <SEOHead
        title="AI Voice Agents & AI Receptionists — GoHighLevel Voice AI Expert | Ahmad Ansari"
        description="AI voice agents built by Ahmad Ansari: bilingual AI callers, AI receptionists, missed-call callback and Messenger bots on GoHighLevel Voice AI, Retell AI and ElevenLabs. Listen to live demo agents."
        canonical="https://ahmadansari.tech/ai-agents"
      />

      <nav className="fixed top-4 left-1/2 -translate-x-1/2 w-[90%] md:w-[80%] max-w-[1000px] h-[64px] bg-white/5 backdrop-blur-xl border border-white/10 rounded-full z-[100] flex items-center px-6 md:px-8">
        <Link to="/" className="flex items-center gap-3 font-display font-bold text-[13px] text-white/70 hover:text-brand-teal transition-all uppercase tracking-widest">
          <ArrowLeft size={16} /> back to home
        </Link>
      </nav>

      <header className="pt-[150px] md:pt-[180px] pb-10 px-6 text-center max-w-[980px] mx-auto">
        <p className="font-sans font-medium text-[13px] text-white/35 tracking-[0.3em] uppercase mb-4">// AI Agents</p>
        <h1 className="font-display font-black text-[clamp(40px,7vw,85px)] leading-[1.05] lowercase text-glow mb-6">
          <span className="text-white">ai voice </span>
          <span className="text-brand-teal">agents</span>
        </h1>
        <p className="font-sans text-[15px] md:text-[16px] text-white/60 leading-[1.75] max-w-[680px] mx-auto">
          AI callers and receptionists that answer every call, call every new lead in minutes, remind, recover no-shows and book straight into the CRM — built on GoHighLevel Voice AI, Retell AI and ElevenLabs.
        </p>
      </header>

      <section className="px-5 md:px-6 max-w-[1150px] mx-auto">
        <Link
          to="/case-studies/genius-ai-system"
          className="group block rounded-[28px] p-[1px] bg-gradient-to-br from-brand-teal/80 via-brand-teal/10 to-white/10"
        >
          <div className="rounded-[27px] bg-[#0b0d0e] grid md:grid-cols-[1.1fr_1fr] overflow-hidden">
            <div className="p-7 md:p-10 flex flex-col">
              <span className="self-start font-sans text-[10px] tracking-widest uppercase bg-brand-teal text-black font-bold px-2.5 py-1 rounded-full mb-5">featured case study</span>
              <h2 className="font-display font-bold text-[24px] md:text-[30px] leading-tight mb-4">Genius AI System — bilingual AI callers</h2>
              <p className="font-sans text-[14.5px] text-white/65 leading-[1.75] mb-6">
                English and Vietnamese voice agents for the full lead lifecycle — speed-to-lead, reminders, no-show recovery and follow-up — plus a 24/7 AI receptionist, missed-call AI callback and a Messenger lead bot, all writing results back into GoHighLevel.
              </p>
              <div className="flex flex-wrap gap-1.5 mb-7">
                {["GHL Voice AI", "Retell AI", "ElevenLabs", "Conversation AI", "Messenger", "EN + VN"].map((t) => (
                  <span key={t} className="font-sans text-[11px] text-white/70 bg-white/[0.06] border border-white/10 rounded-full px-2.5 py-1">{t}</span>
                ))}
              </div>
              <span className="mt-auto inline-flex items-center gap-2 font-display font-bold text-[14px] text-brand-teal lowercase">
                read the case study <ArrowUpRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </div>
            <div className="relative min-h-[220px] bg-[#111]">
              <img src="/cs-genius-1.webp" alt="Genius AI System website — AI voice agents platform" loading="lazy" decoding="async" width={1458} height={812} className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700" />
            </div>
          </div>
        </Link>

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-3 mt-16 mb-6">
          <div>
            <h2 className="font-display font-bold text-[22px] text-brand-teal lowercase">live demo agents</h2>
            <p className="font-sans text-[14px] text-white/50 mt-1">Open a demo and talk to the agent in your browser.</p>
          </div>
          <span className="inline-flex items-center gap-2 font-sans text-[12.5px] text-white/55">
            <Lock size={14} className="text-brand-teal" /> Demos are password-protected —{" "}
            <a href="https://wa.me/923159719629" target="_blank" rel="noopener noreferrer" className="text-brand-teal underline underline-offset-2">ask me for access</a>
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {demos.map((d) => (
            <a
              key={d.url}
              href={d.url}
              target="_blank"
              rel="noopener noreferrer"
              className="pf3d group rounded-[22px] p-[1px] bg-white/10 hover:bg-brand-teal/60 transition-colors"
            >
              <div className="pf3d-inner h-full rounded-[21px] bg-[#0b0d0e] p-6 flex flex-col">
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-11 h-11 rounded-full bg-brand-teal/15 border border-brand-teal/40 flex items-center justify-center agent-pulse">
                    <PhoneCall size={18} className="text-brand-teal" />
                  </span>
                  <div>
                    <h3 className="font-display font-bold text-[16px] leading-tight">{d.name}</h3>
                    <span className="font-sans text-[11.5px] text-brand-teal/80 uppercase tracking-wider">{d.niche}</span>
                  </div>
                </div>
                <p className="font-sans text-[14px] text-white/60 leading-[1.65] mb-5">{d.desc}</p>
                <span className="mt-auto inline-flex items-center gap-2 font-sans font-semibold text-[13px] text-white group-hover:text-brand-teal transition-colors">
                  Try the demo call <ArrowUpRight size={15} />
                </span>
              </div>
            </a>
          ))}
          <a
            href="https://www.innovasaleslab.com/agentvoices"
            target="_blank"
            rel="noopener noreferrer"
            className="pf3d group rounded-[22px] p-[1px] bg-gradient-to-br from-brand-teal/60 to-white/10"
          >
            <div className="pf3d-inner h-full rounded-[21px] bg-[#0b0d0e] p-6 flex flex-col">
              <span className="w-11 h-11 rounded-full bg-brand-teal text-black flex items-center justify-center mb-4">
                <Mic size={18} />
              </span>
              <h3 className="font-display font-bold text-[16px] mb-2">Agent voice library</h3>
              <p className="font-sans text-[14px] text-white/60 leading-[1.65] mb-5">Browse the voices available for a custom agent — American, British, Spanish and more.</p>
              <span className="mt-auto inline-flex items-center gap-2 font-sans font-semibold text-[13px] text-white group-hover:text-brand-teal transition-colors">
                Listen to voices <ArrowUpRight size={15} />
              </span>
            </div>
          </a>
        </div>
      </section>

      <div className="text-center mt-20 px-6">
        <a
          href="https://wa.me/923159719629"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-brand-teal text-black font-display font-bold text-[14px] tracking-wider rounded-full px-8 py-4 hover:shadow-[0_0_40px_rgba(0,229,200,0.5)] transition-shadow"
        >
          GET YOUR OWN AI AGENT
        </a>
      </div>
    </div>
  );
};

export default AIAgents;
