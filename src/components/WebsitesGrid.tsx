import { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { websites, niches, type Niche } from "@/data/websites";

const TOOLS: (Niche | "All")[] = ["All", ...niches];
const host = (u: string) => u.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

const WebsitesGrid = () => {
  const [tool, setTool] = useState<(typeof TOOLS)[number]>("All");
  const [q, setQ] = useState("");
  const list = useMemo(
    () =>
      websites.filter(
        (w) =>
          (tool === "All" || w.niche === tool) &&
          (!q || w.name.toLowerCase().includes(q.toLowerCase()) || w.url.toLowerCase().includes(q.toLowerCase()))
      ),
    [tool, q]
  );

  return (
    <section id="websites" className="px-5 md:px-12 max-w-[1300px] mx-auto mt-20 scroll-mt-28">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-6">
        <div>
          <h2 className="font-display font-bold text-[20px] text-brand-teal lowercase">websites i&apos;ve built</h2>
          <p className="font-sans text-[14px] text-white/50 mt-1">{websites.length} live websites across real estate, finance, contractors and home services.</p>
        </div>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search a business…"
          className="w-full md:w-[260px] bg-white/[0.04] border border-white/15 rounded-full px-4 py-2.5 font-sans text-[13.5px] text-white placeholder:text-white/35 focus:outline-none focus:border-brand-teal/60"
        />
      </div>

      <div className="flex flex-wrap gap-2 mb-7">
        {TOOLS.map((t) => {
          const n = t === "All" ? websites.length : websites.filter((w) => w.niche === t).length;
          return (
            <button
              key={t}
              onClick={() => setTool(t)}
              className={`font-sans text-[12.5px] rounded-full px-4 py-2 border transition-colors ${
                tool === t ? "bg-brand-teal text-black border-brand-teal font-semibold" : "border-white/15 text-white/70 hover:border-brand-teal/60"
              }`}
            >
              {t} <span className="opacity-60 ml-1">{n}</span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
        {list.map((w) => (
          <a
            key={w.url}
            href={w.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 rounded-[16px] border border-white/10 bg-gradient-to-br from-white/[0.05] to-white/[0.01] px-4 py-3.5 hover:border-brand-teal/60 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-12px_rgba(0,229,200,0.45)] transition-all"
          >
            <span className="relative w-10 h-10 shrink-0 rounded-[11px] bg-white flex items-center justify-center overflow-hidden">
              <span className="absolute inset-0 flex items-center justify-center font-display font-black text-[15px] text-[#0b1220]">{w.name[0]}</span>
              <img
                onError={(e) => { e.currentTarget.style.display = "none"; }}
                src={`https://www.google.com/s2/favicons?domain=${host(w.url)}&sz=64`}
                alt=""
                width={24}
                height={24}
                loading="lazy"
                decoding="async"
                className="relative w-6 h-6 object-contain bg-white"
              />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-sans font-semibold text-[14px] text-white leading-tight truncate">{w.name}</span>
              <span className="block font-sans text-[12px] text-white/45 truncate">{host(w.url)}</span>
              <span className="inline-block mt-1 font-sans text-[10.5px] tracking-wide text-brand-teal/80">{w.niche} · {w.tool}</span>
            </span>
            <ArrowUpRight size={16} className="text-white/30 group-hover:text-brand-teal shrink-0 transition-colors" />
          </a>
        ))}
      </div>
      {list.length === 0 && <p className="font-sans text-white/50 text-[14px] mt-4">No match.</p>}
    </section>
  );
};

export default WebsitesGrid;
