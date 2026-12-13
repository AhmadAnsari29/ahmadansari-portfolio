import { Link } from "react-router-dom";
import { ArrowUpRight, BookOpen } from "lucide-react";
import type { PortfolioItem } from "@/data/portfolio";

const PortfolioCard = ({ item, big = false }: { item: PortfolioItem; big?: boolean }) => (
  <article
    className={`pf3d group reveal relative rounded-[24px] p-[1px] ${big ? "bg-gradient-to-br from-brand-teal/70 via-brand-teal/10 to-white/10" : "bg-white/10"}`}
  >
    <div className="pf3d-inner h-full rounded-[23px] bg-[#0b0d0e] p-6 md:p-7 flex flex-col">
      <div className="flex items-center justify-between gap-3 mb-4">
        <span className="font-sans text-[10.5px] md:text-[11px] tracking-[0.18em] uppercase text-brand-teal/80">{item.category}</span>
        {item.featured && (
          <span className="font-sans text-[10px] tracking-widest uppercase bg-brand-teal text-black font-bold px-2.5 py-1 rounded-full">featured</span>
        )}
      </div>
      <h3 className={`font-display font-bold text-white leading-tight mb-3 ${big ? "text-[22px] md:text-[26px]" : "text-[18px] md:text-[19px]"}`}>{item.name}</h3>
      <p className="font-sans text-[14px] text-white/60 leading-[1.7] mb-5">{item.summary}</p>
      <div className="flex flex-wrap gap-1.5 mb-6">
        {item.tags.map((t) => (
          <span key={t} className="font-sans text-[11px] text-white/70 bg-white/[0.06] border border-white/10 rounded-full px-2.5 py-1">
            {t}
          </span>
        ))}
      </div>
      <div className="mt-auto flex flex-wrap gap-2">
        {item.links?.map((l) => (
          <a
            key={l.url}
            href={l.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 bg-white text-black font-sans font-semibold text-[12.5px] rounded-full px-4 py-2 hover:bg-brand-teal transition-colors"
          >
            {l.label} <ArrowUpRight size={14} />
          </a>
        ))}
        {item.caseStudy && (
          <Link
            to={`/case-studies/${item.caseStudy}`}
            className="inline-flex items-center gap-1.5 border border-brand-teal/50 text-brand-teal font-sans font-semibold text-[12.5px] rounded-full px-4 py-2 hover:bg-brand-teal hover:text-black transition-colors"
          >
            <BookOpen size={14} /> Case study
          </Link>
        )}
      </div>
    </div>
  </article>
);

export default PortfolioCard;
