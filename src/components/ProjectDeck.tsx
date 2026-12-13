import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";

type DeckCard = { title: string; desc: string; img: string; link: string; tag: string };

const A2P_IMG = "https://images.leadconnectorhq.com/image/f_webp/q_80/r_800/u_https://vibe.filesafe.space/1783506623027726450/attachments/172a9b8f-641a-40dd-a9dd-0af86756cd83.jpg";

const cards: DeckCard[] = [
  { title: "Funnels & Websites", tag: "Web", desc: "High-converting GHL funnels and custom-coded websites, SEO-ready.", img: "/cs-fcre-home-hero.webp", link: "/funnels" },
  { title: "AI Automations", tag: "n8n · Make · Zapier", desc: "Workflows that price, route, follow up and report on their own.", img: "/cs-vesta-n8n-overview.webp", link: "/case-studies/vesta-lending" },
  { title: "Dashboards", tag: "Custom UI", desc: "Branded client portals and dashboards on top of live CRM data.", img: "/dash-ffb-dashboard.webp", link: "/dashboards" },
  { title: "AI Agents", tag: "Voice & chat", desc: "Voice and chat agents that call, book, remind and recover no-shows.", img: "/cs-genius-1.webp", link: "/ai-agents" },
  { title: "Estimate Calculators", tag: "Pricing engines", desc: "Live quote and pricing tools wired into the CRM.", img: "/dash-vesta-pricer.webp", link: "/case-studies/vesta-lending" },
  { title: "Custom Solutions", tag: "Full stack", desc: "Listing engines, databases and admin portals connected to GHL.", img: "/cs-fcre-architecture.webp", link: "/case-studies/fcre" },
  { title: "A2P Verification", tag: "Compliance", desc: "Approved A2P 10DLC brands and campaigns so every SMS lands.", img: A2P_IMG, link: "/a2p-verification" },
];

const ProjectDeck = () => {
  const n = cards.length;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [narrow, setNarrow] = useState(false);
  const touchX = useRef<number | null>(null);

  const go = useCallback((d: number) => setActive((a) => (a + d + n) % n), [n]);

  useEffect(() => {
    const onR = () => setNarrow(window.innerWidth < 768);
    onR();
    window.addEventListener("resize", onR);
    return () => window.removeEventListener("resize", onR);
  }, []);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => go(1), 3800);
    return () => clearInterval(t);
  }, [paused, go]);

  const style = (i: number): React.CSSProperties => {
    let d = i - active;
    if (d > n / 2) d -= n;
    if (d < -n / 2) d += n;
    const ad = Math.abs(d);
    const step = narrow ? 58 : 210;
    return {
      transform: `translateX(calc(-50% + ${d * step}px)) translateY(${ad * (narrow ? 14 : 26)}px) rotate(${d * (narrow ? 5 : 7)}deg) scale(${1 - ad * 0.08})`,
      zIndex: 20 - ad,
      opacity: ad > 3 ? 0 : 1,
      filter: ad ? `brightness(${1 - ad * 0.18})` : "none",
      pointerEvents: ad > 3 ? "none" : "auto",
    };
  };

  return (
    <div
      className="deck-wrap"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => { touchX.current = e.touches[0].clientX; setPaused(true); }}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
        touchX.current = null;
      }}
    >
      <div className="deck">
        {cards.map((c, i) => {
          const isActive = i === active;
          return (
            <article
              key={c.title}
              className={`deck-card ${isActive ? "is-active" : ""}`}
              style={style(i)}
              onClick={() => !isActive && setActive(i)}
            >
              <div className="deck-img">
                <img src={c.img} alt={`${c.title} — example of Ahmad's work`} loading="lazy" decoding="async" />
                <span className="deck-tag">{c.tag}</span>
                <span className="deck-num">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <div className="deck-body">
                <h3>{c.title}</h3>
                <p>{c.desc}</p>
                {isActive ? (
                  <Link to={c.link} className="deck-cta">
                    explore <ArrowUpRight size={16} />
                  </Link>
                ) : (
                  <span className="deck-cta deck-cta-ghost">view</span>
                )}
              </div>
            </article>
          );
        })}
      </div>

      <div className="flex items-center justify-center gap-4 mt-6 md:mt-10 relative z-30">
        <button aria-label="Previous" onClick={() => go(-1)} className="deck-arrow"><ArrowLeft size={18} /></button>
        <div className="flex gap-2">
          {cards.map((c, i) => (
            <button
              key={c.title}
              aria-label={c.title}
              onClick={() => setActive(i)}
              className={`h-2 rounded-full transition-all duration-300 ${i === active ? "w-8 bg-brand-teal shadow-[0_0_12px_rgba(0,229,200,0.8)]" : "w-2 bg-white/25 hover:bg-white/50"}`}
            />
          ))}
        </div>
        <button aria-label="Next" onClick={() => go(1)} className="deck-arrow"><ArrowRight size={18} /></button>
      </div>
    </div>
  );
};

export default ProjectDeck;
