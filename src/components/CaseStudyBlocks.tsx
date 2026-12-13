import type { Block, Img, CaseStudyDetail } from "@/data/caseStudyDetails";

const Figure = ({ img }: { img: Img }) => (
  <figure className="reveal">
    <a href={img.src} target="_blank" rel="noopener noreferrer" className="block">
      <div
        className={`rounded-[16px] md:rounded-[22px] overflow-hidden border shadow-[0_0_45px_rgba(0,229,200,0.10)] ${
          img.light ? "bg-white border-white/20 p-2 md:p-4" : "bg-[#111] border-white/10"
        }`}
      >
        <img src={img.src} alt={img.caption} loading="lazy" decoding="async" width={img.w} height={img.h} className="w-full h-auto block rounded-[8px]" />
      </div>
    </a>
    <figcaption className="font-sans text-[12px] md:text-[13px] text-white/45 mt-3 pl-1 leading-[1.6]">{img.caption}</figcaption>
  </figure>
);

const Dot = () => <span className="w-[7px] h-[7px] rounded-full bg-brand-teal mt-[9px] shrink-0 shadow-[0_0_10px_rgba(0,229,200,0.8)]" />;

const Sub = ({ children }: { children: React.ReactNode }) => (
  <h3 className="font-display font-bold text-[16px] md:text-[18px] text-white lowercase mb-4">{children}</h3>
);

const BlockView = ({ b }: { b: Block }) => {
  switch (b.type) {
    case "h":
      return (
        <div className="reveal pt-10 md:pt-16">
          {b.kicker && <p className="font-sans font-medium text-[11px] md:text-[12px] text-brand-teal/80 tracking-[0.3em] uppercase mb-3">// {b.kicker}</p>}
          <h2 className="font-display font-black text-[clamp(28px,5vw,50px)] lowercase text-glow leading-[1.05] text-white">{b.title}</h2>
          {b.intro && <p className="font-sans text-[15px] md:text-[16px] text-white/65 leading-[1.8] mt-5 max-w-[860px]">{b.intro}</p>}
        </div>
      );
    case "p":
      return <p className="reveal font-sans text-[15px] text-white/65 leading-[1.8] max-w-[860px]">{b.text}</p>;
    case "list":
      return (
        <div className="reveal">
          {b.title && <Sub>{b.title}</Sub>}
          <ul className="flex flex-col gap-3">
            {b.items.map((t) => (
              <li key={t} className="flex items-start gap-3">
                <Dot />
                <span className="font-sans text-[15px] text-white/80 leading-[1.7]">{t}</span>
              </li>
            ))}
          </ul>
        </div>
      );
    case "stats":
      return <Stats items={b.items} />;
    case "table":
      return (
        <div className="reveal">
          {b.title && <Sub>{b.title}</Sub>}
          <div className="overflow-x-auto rounded-[16px] border border-white/10 bg-black/40">
            <table className="w-full min-w-[560px] text-left">
              <thead>
                <tr className="bg-brand-teal/10">
                  {b.head.map((h) => (
                    <th key={h} className="font-sans font-semibold text-[12px] tracking-[0.08em] uppercase text-brand-teal px-4 py-3">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {b.rows.map((r, i) => (
                  <tr key={i} className="border-t border-white/[0.07] align-top">
                    {r.map((c, j) => (
                      <td key={j} className={`font-sans text-[13.5px] leading-[1.65] px-4 py-3 ${j === 0 ? "text-white font-semibold whitespace-nowrap md:whitespace-normal" : "text-white/70"}`}>{c}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );
    case "steps":
      return (
        <div className="reveal">
          {b.title && <Sub>{b.title}</Sub>}
          <ol className={`grid grid-cols-1 sm:grid-cols-2 ${b.items.length === 6 ? "lg:grid-cols-3" : "lg:grid-cols-5"} gap-3 md:gap-4`}>
            {b.items.map((s, i) => (
              <li key={s.title} className="bg-black border border-brand-teal/30 rounded-[16px] p-5 shadow-[0_0_25px_rgba(0,229,200,0.07)]">
                <span className="font-display font-black text-[12px] text-black bg-brand-teal rounded-full w-7 h-7 flex items-center justify-center mb-3">{i + 1}</span>
                <h4 className="font-display font-bold text-[14.5px] text-white lowercase mb-1.5">{s.title}</h4>
                <p className="font-sans text-[13.5px] text-white/60 leading-[1.6]">{s.desc}</p>
              </li>
            ))}
          </ol>
          {b.note && <p className="font-sans text-[13px] text-white/45 mt-3">{b.note}</p>}
        </div>
      );
    case "img":
      return <Figure img={b.img} />;
    case "gallery":
      return (
        <div className={`grid grid-cols-1 ${b.cols === 3 ? "sm:grid-cols-3" : "md:grid-cols-2"} gap-5 md:gap-6`}>
          {b.items.map((img) => (
            <Figure key={img.src} img={img} />
          ))}
        </div>
      );
    case "tags":
      return (
        <div className="reveal">
          {b.title && <Sub>{b.title}</Sub>}
          <div className="flex flex-wrap gap-2">
            {b.items.map((t) => (
              <code key={t} className="font-mono text-[12px] text-brand-teal bg-brand-teal/10 border border-brand-teal/25 rounded-[6px] px-2.5 py-1">{t}</code>
            ))}
          </div>
        </div>
      );
    case "cards":
      return (
        <div className={`grid grid-cols-1 ${b.items.length > 1 ? "md:grid-cols-2" : ""} gap-5`}>
          {b.items.map((c) => (
            <div key={c.title} className="reveal rounded-[20px] p-6 md:p-7 bg-gradient-to-br from-white/[0.06] to-white/[0.01] border border-brand-teal/25">
              <h3 className="font-display font-bold text-[17px] text-brand-teal lowercase mb-4">{c.title}</h3>
              <ul className="flex flex-col gap-3">
                {c.items.map((t) => (
                  <li key={t} className="flex items-start gap-3">
                    <Dot />
                    <span className="font-sans text-[14.5px] text-white/80 leading-[1.7]">{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      );
    case "callout":
      return (
        <div className="reveal rounded-[18px] border-l-4 border-brand-teal bg-brand-teal/[0.07] px-5 md:px-7 py-5">
          <p className="font-sans font-medium text-[15px] md:text-[16px] text-white/90 leading-[1.7]">{b.text}</p>
        </div>
      );
  }
};

const Stats = ({ items }: { items: { v: string; l: string }[] }) => (
  <div className="reveal grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
    {items.map((s) => (
      <div key={s.l} className="rounded-[16px] bg-black border border-white/10 p-4 md:p-5">
        <div className="font-display font-black text-[30px] md:text-[38px] text-brand-teal text-glow leading-none">{s.v}</div>
        <div className="font-sans text-[12px] md:text-[13px] text-white/55 mt-2 leading-snug">{s.l}</div>
      </div>
    ))}
  </div>
);

export const CaseStudyDetailView = ({ d }: { d: CaseStudyDetail }) => (
  <section className="px-5 md:px-6 max-w-[1100px] mx-auto flex flex-col gap-6 md:gap-8">
    {d.links && (
      <div className="reveal flex flex-wrap gap-3">
        {d.links.map((l) => (
          <a
            key={l.label}
            href={l.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white text-black font-sans font-semibold text-[14px] rounded-full px-5 py-2.5 hover:bg-brand-teal transition-colors"
          >
            {l.label} <span aria-hidden>↗</span>
            {l.note && <span className="font-normal text-[11px] text-black/50">({l.note})</span>}
          </a>
        ))}
      </div>
    )}
    {d.showcase && (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
        {d.showcase.map((img) => (
          <Figure key={img.src} img={img} />
        ))}
      </div>
    )}
    <div className="reveal grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-4 rounded-[20px] border border-white/10 bg-white/[0.03] p-6 md:p-8">
      {d.meta.map((m) => (
        <div key={m.label}>
          <p className="font-sans text-[11px] tracking-[0.2em] uppercase text-white/40 mb-1">{m.label}</p>
          <p className="font-sans text-[14.5px] text-white/85 leading-[1.6]">{m.value}</p>
        </div>
      ))}
    </div>
    <Stats items={d.stats} />
    {d.sections.map((b, i) => (
      <BlockView key={i} b={b} />
    ))}
  </section>
);
