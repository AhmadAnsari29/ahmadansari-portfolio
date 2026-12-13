import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { SEOHead } from "@/components/SEOHead";
import PortfolioCard from "@/components/PortfolioCard";
import { portfolio, categories, type Category } from "@/data/portfolio";
import WebsitesGrid from "@/components/WebsitesGrid";
import { websites } from "@/data/websites";

const Portfolio = () => {
  const [filter, setFilter] = useState<Category | "All">("All");
  const featured = portfolio.filter((p) => p.featured);
  const rest = useMemo(
    () => portfolio.filter((p) => !p.featured && (filter === "All" || p.category === filter)),
    [filter]
  );

  useEffect(() => {
    if (window.location.hash === "#websites") {
      setTimeout(() => document.getElementById("websites")?.scrollIntoView({ behavior: "smooth" }), 300);
    } else window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("in")),
      { threshold: 0.08 }
    );
    document.querySelectorAll(".reveal:not(.in)").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [filter]);

  return (
    <div className="min-h-screen bg-brand-base text-white pb-32 overflow-x-hidden">
      <SEOHead
        title="GoHighLevel Portfolio — 89+ GHL Websites, Portals & Automations | Ahmad Ansari"
        description="GoHighLevel portfolio of Ahmad Ansari: client portals, CRM builds, AI agents and automations, plus 89+ live GHL websites for real estate, finance, contractors, roofing, remodeling, lawn care, cleaning and HVAC businesses."
        canonical="https://ahmadansari.tech/portfolio"
      />

      <nav className="fixed top-4 left-1/2 -translate-x-1/2 w-[90%] md:w-[80%] max-w-[1000px] h-[64px] bg-white/5 backdrop-blur-xl border border-white/10 rounded-full z-[100] flex items-center justify-between px-6 md:px-8">
        <Link to="/" className="flex items-center gap-3 font-display font-bold text-[13px] text-white/70 hover:text-brand-teal transition-all uppercase tracking-widest">
          <ArrowLeft size={16} />
          back to home
        </Link>
        <span className="font-sans text-[12px] text-white/40 tracking-wider">{portfolio.length} projects · {websites.length} websites</span>
      </nav>

      <header className="pt-[150px] md:pt-[180px] pb-[40px] px-6 text-center max-w-[1000px] mx-auto reveal">
        <p className="font-sans font-medium text-[13px] text-white/35 tracking-[0.3em] uppercase mb-4">// Portfolio</p>
        <h1 className="font-display font-black text-[clamp(40px,7vw,85px)] leading-[1.1] lowercase text-glow mb-6">
          <span className="text-white">things i&apos;ve </span>
          <span className="text-brand-teal">built</span>
        </h1>
        <p className="font-sans text-[15px] text-white/60 leading-[1.75] max-w-[640px] mx-auto">
          Client portals, websites, CRM systems and automations — built in GoHighLevel and custom code, connected to the tools each business already uses.
        </p>
      </header>

      <section className="px-5 md:px-12 max-w-[1300px] mx-auto">
        <h2 className="font-display font-bold text-[20px] text-brand-teal lowercase mb-6">featured builds</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6 mb-16">
          {featured.map((p) => (
            <PortfolioCard key={p.name} item={p} big />
          ))}
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          {(["All", ...categories] as const).map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`font-sans text-[12.5px] rounded-full px-4 py-2 border transition-colors ${
                filter === c ? "bg-brand-teal text-black border-brand-teal font-semibold" : "border-white/15 text-white/70 hover:border-brand-teal/60"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {rest.map((p) => (
            <PortfolioCard key={p.name} item={p} />
          ))}
        </div>
      </section>

      <WebsitesGrid />

      <div className="text-center mt-20 px-6">
        <a
          href="https://wa.me/923159719629"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-brand-teal text-black font-display font-bold text-[14px] tracking-wider rounded-full px-8 py-4 hover:shadow-[0_0_40px_rgba(0,229,200,0.5)] transition-shadow"
        >
          START YOUR PROJECT
        </a>
      </div>
    </div>
  );
};

export default Portfolio;
