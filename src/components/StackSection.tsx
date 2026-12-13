import { useMemo, useRef, useState } from "react";
import { Github } from "lucide-react";
import { stackGroups, ringItems, type StackItem } from "@/data/stack";

const GITHUB = "https://github.com/AhmadAnsari29";
import ghlRound from "@/assets/ghl-round.webp";
const GHL_ICON = ghlRound;

const Logo = ({ item, size = 28 }: { item: StackItem; size?: number }) => {
  if (item.img) return <img src={item.img} alt="" width={size} height={size} loading="lazy" className="object-contain" style={{ width: size, height: size }} />;
  if (item.mono)
    return (
      <span
        className="rounded-[8px] flex items-center justify-center font-display font-black text-white"
        style={{ width: size, height: size, background: item.hex, fontSize: size * 0.55 }}
      >
        {item.mono}
      </span>
    );
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} role="img" aria-hidden="true">
      <path d={item.path} fill={item.hex} />
    </svg>
  );
};

// very dark brand marks (Vercel, Next.js, Notion…) would vanish on dark keys: draw them white
const isDark = (hex: string) => {
  const n = parseInt(hex.replace("#", ""), 16);
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 60;
};

const Keycap = ({ item, i }: { item: StackItem; i: number }) => {
  const dark = !item.img && !item.mono && isDark(item.hex);
  const glow = dark ? "#00e5c8" : item.hex;
  const shown = dark ? { ...item, hex: "#ffffff" } : item;
  return (
    <div className="keycap" style={{ ["--glow" as string]: glow, animationDelay: `${Math.min(i, 40) * 18}ms` }} title={item.name}>
      <div className="keycap-face">
        <span className="keycap-icon">
          <Logo item={shown} size={44} />
        </span>
        <span className="keycap-name">{item.name}</span>
      </div>
    </div>
  );
};

// grid plane that leans toward the cursor
const KeyWall = ({ items }: { items: StackItem[] }) => {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el || window.innerWidth < 768) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `rotateX(${(10 - y * 6).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg)`;
    el.style.setProperty("--mx", `${(x + 0.5) * 100}%`);
    el.style.setProperty("--my", `${(y + 0.5) * 100}%`);
  };
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = "";
  };
  return (
    <div className="keywall-stage" onMouseMove={onMove} onMouseLeave={onLeave}>
      <div ref={ref} className="keywall">
        {items.map((it, i) => (
          <Keycap key={it.name} item={it} i={i} />
        ))}
      </div>
    </div>
  );
};

const StackSection = () => {
  const n = ringItems.length;
  const [tab, setTab] = useState("All");
  const all = useMemo(() => stackGroups.flatMap((g) => g.items), []);
  const items = tab === "All" ? all : stackGroups.find((g) => g.title === tab)?.items ?? all;
  return (
    <section id="stack" className="bg-black border-y border-white/5 py-[64px] md:py-[110px] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none stack-grid" />
      <div className="absolute left-1/2 top-[340px] -translate-x-1/2 w-[700px] h-[700px] rounded-full soft-glow pointer-events-none" />

      <div className="max-w-[1320px] mx-auto px-4 md:px-6 relative">
        <div className="text-center mb-6 reveal">
          <h2 className="font-display font-black text-[clamp(44px,12vw,170px)] text-glow leading-none lowercase">
            <span className="text-brand-teal">st</span>
            <span className="text-white">ack</span>
          </h2>
          <p className="font-sans font-medium text-[12px] md:text-[13px] text-white/45 tracking-[0.2em] mt-2 uppercase">
            ghl developer · full stack developer · integration engineer
          </p>
        </div>

        {/* 3D orbit */}
        <div className="stack-scene reveal" aria-hidden="true">
          <div className="stack-core">
            <img src={GHL_ICON} alt="GoHighLevel" width={128} height={128} className="stack-core-logo" />
          </div>
          <div className="stack-ring">
            {ringItems.map((it, i) => (
              <div key={it.name} className="stack-ring-item" style={{ ["--a" as string]: `${(360 / n) * i}deg` }}>
                <div className="stack-ring-face">
                  <Logo item={it} size={30} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="text-center font-display font-bold text-[clamp(18px,3vw,28px)] text-white lowercase mt-2 mb-12 md:mb-16 reveal">
          if it has an api, <span className="text-brand-teal">i can connect it to your crm.</span>
        </p>

        <div className="flex flex-wrap justify-center gap-2 md:gap-3 mb-10 md:mb-14 reveal">
          {[{ title: "All", n: all.length }, ...stackGroups.map((g) => ({ title: g.title, n: g.items.length }))].map((t) => (
            <button
              key={t.title}
              onClick={() => setTab(t.title)}
              className={`stack-tab ${tab === t.title ? "is-on" : ""}`}
            >
              {t.title.toLowerCase()} <span className="stack-tab-n">{t.n}</span>
            </button>
          ))}
        </div>

        <KeyWall key={tab} items={items} />

        <div className="mt-10 flex justify-center reveal">
          <a
            href={GITHUB}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 border border-brand-teal/40 bg-black rounded-full px-6 py-3 font-display font-bold text-[13px] text-white tracking-wider hover:border-brand-teal hover:text-brand-teal transition-colors"
          >
            <Github size={18} className="text-brand-teal" /> github.com/AhmadAnsari29
          </a>
        </div>
      </div>
    </section>
  );
};

export default StackSection;
