import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { websites, niches, type Niche, type WebsiteBuild } from "@/data/websites";

const host = (u: string) => u.replace(/^https?:\/\/(www\.)?/, "").replace(/\/.*$/, "");

const NICHE_ICON: Record<Niche, string> = {
  "Real Estate": "🏡",
  "Finance & Lending": "💳",
  "Contractors & Construction": "🏗️",
  "Roofing & Exteriors": "🏠",
  "Home Interior & Remodeling": "🛋️",
  "Lawn, Landscape & Tree": "🌳",
  "Cleaning Services": "🧽",
  "HVAC, Plumbing & Appliances": "🔧",
  "Business & Brands": "💼",
};

const SiteCard = ({ w, i }: { w: WebsiteBuild; i: number }) => (
  <a
    href={w.url}
    target="_blank"
    rel="noopener noreferrer"
    className="wave-card"
    data-cursor="VISIT"
    style={{ animationDelay: `${(i % 12) * -0.42}s` }}
    title={`${w.name} — ${host(w.url)}`}
  >
    <span className="wave-fav">
      <span className="wave-fav-letter">{w.name[0]}</span>
      <img
        src={`https://www.google.com/s2/favicons?domain=${host(w.url)}&sz=64`}
        alt=""
        width={28}
        height={28}
        loading="lazy"
        decoding="async"
        onError={(e) => {
          e.currentTarget.style.display = "none";
        }}
      />
    </span>
    <span className="min-w-0 flex-1">
      <span className="wave-name">{w.name}</span>
      <span className="wave-host">{host(w.url)}</span>
      <span className="wave-niche">{w.niche}</span>
    </span>
    <ArrowUpRight size={16} className="wave-arrow" />
  </a>
);

const WebsitesShowcase = () => {
  const [niche, setNiche] = useState<Niche | "All">("All");
  const list = useMemo(() => (niche === "All" ? websites : websites.filter((w) => w.niche === niche)), [niche]);

  // spread the sites over 3 rows (2 when the list is short); repeat short rows so the loop never shows a gap
  const rows = useMemo(() => {
    const n = list.length > 12 ? 3 : list.length > 5 ? 2 : 1;
    return Array.from({ length: n }, (_, r) => {
      let row = list.filter((_, i) => i % n === r);
      while (row.length < 7) row = row.concat(row);
      return row;
    });
  }, [list]);

  return (
    <section id="websites" className="relative bg-black py-[64px] md:py-[110px] overflow-hidden border-t border-white/5">
      <div className="absolute inset-0 pointer-events-none wave-bg" />
      <div className="relative max-w-[1200px] mx-auto px-5 md:px-6 text-center">
        <h2 className="font-display font-black text-[clamp(44px,11vw,150px)] text-glow leading-none lowercase reveal">
          <span className="text-brand-teal">web</span>
          <span className="text-white">sites</span>
        </h2>
        <p className="font-sans font-medium text-[12px] md:text-[13px] text-white/45 tracking-[0.2em] mt-3 uppercase reveal">
          {websites.length} live websites · {niches.length} industries · tap any card to visit
        </p>

        <div className="wave-tabs reveal">
          {(["All", ...niches] as const).map((n) => {
            const count = n === "All" ? websites.length : websites.filter((w) => w.niche === n).length;
            return (
              <button key={n} onClick={() => setNiche(n)} className={`wave-tab ${niche === n ? "is-on" : ""}`}>
                {n !== "All" && <span aria-hidden="true">{NICHE_ICON[n]}</span>}
                {n} <span className="wave-tab-n">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="wave-stage" key={niche}>
        {rows.map((row, r) => (
          <div className="wave-row" key={r}>
            <div
              className="wave-track"
              style={{ animationDuration: `${Math.max(row.length * (r === 1 ? 5.2 : 4.4), 30)}s` }}
            >
              {[...row, ...row].map((w, i) => (
                <SiteCard key={`${w.url}-${i}`} w={w} i={i + r * 3} />
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="relative mt-10 flex justify-center">
        <Link
          to="/portfolio#websites"
          className="inline-flex items-center gap-2 border border-brand-teal/40 bg-black rounded-full px-6 py-3 font-display font-bold text-[13px] text-white tracking-wider hover:border-brand-teal hover:text-brand-teal transition-colors"
        >
          SEE THE FULL LIST <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
};

export default WebsitesShowcase;
