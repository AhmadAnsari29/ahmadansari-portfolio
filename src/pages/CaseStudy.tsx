import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { SEOHead } from "@/components/SEOHead";
import { caseStudies } from "@/data/caseStudies";
import NotFound from "./NotFound";
import { caseStudyDetails } from "@/data/caseStudyDetails";
import { CaseStudyDetailView } from "@/components/CaseStudyBlocks";

const CaseStudy = () => {
  const { slug } = useParams();
  const cs = caseStudies.find((c) => c.slug === slug);
  const idx = caseStudies.findIndex((c) => c.slug === slug);
  const next = caseStudies[(idx + 1) % caseStudies.length];

  useEffect(() => {
    window.scrollTo(0, 0);
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("in")),
      { threshold: 0.1 }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [slug]);

  if (!cs) return <NotFound />;
  const detail = caseStudyDetails[cs.slug];

  return (
    <div className="min-h-screen bg-brand-base text-white pb-24 overflow-x-hidden">
      <SEOHead
        title={`${cs.client} — ${cs.title} | GoHighLevel Case Study by Ahmad Ansari`}
        description={cs.summary}
        canonical={`https://ahmadansari.tech/case-studies/${cs.slug}`}
        ogImage={`https://ahmadansari.tech${cs.cover}`}
      />

      <nav className="fixed top-4 left-1/2 -translate-x-1/2 w-[90%] md:w-[80%] max-w-[1000px] h-[60px] md:h-[64px] bg-white/5 backdrop-blur-xl border border-white/10 rounded-full z-[100] flex items-center justify-between px-6 md:px-8">
        <Link to="/#case-studies" className="flex items-center gap-3 font-display font-bold text-[12px] md:text-[13px] text-white/70 hover:text-brand-teal transition-all uppercase tracking-widest">
          <ArrowLeft size={16} />
          back
        </Link>
        <span className="font-sans text-[11px] md:text-[12px] text-white/40 tracking-wider uppercase">case study</span>
      </nav>

      <header className="pt-[130px] md:pt-[170px] pb-10 px-5 md:px-6 max-w-[1100px] mx-auto reveal">
        <p className="font-sans font-medium text-[12px] md:text-[13px] text-brand-teal tracking-[0.25em] uppercase mb-4">// {cs.client}</p>
        <h1 className="font-display font-black text-[clamp(34px,7vw,80px)] leading-[1.05] lowercase text-glow mb-5">{cs.title}</h1>
        <p className="font-sans text-[15px] md:text-[17px] text-white/65 leading-[1.75] max-w-[760px]">{cs.summary}</p>
        <p className="font-sans text-[13px] text-white/40 mt-4">{cs.industry}</p>
        <div className="flex flex-wrap gap-2 mt-6">
          {cs.stack.map((s) => (
            <span key={s} className="bg-brand-teal/10 border border-brand-tealBorder rounded-[4px] px-3 py-1 font-sans font-semibold text-[11px] md:text-[12px] tracking-[0.08em] text-brand-teal">
              {s}
            </span>
          ))}
        </div>
      </header>

      {detail ? (
        <CaseStudyDetailView d={detail} />
      ) : (
        <>
      <section className="px-5 md:px-6 max-w-[1100px] mx-auto flex flex-col gap-6">
        {cs.shots.map((s) => (
          <figure key={s.src} className="reveal">
            <div className="rounded-[18px] md:rounded-[24px] overflow-hidden border border-white/10 shadow-[0_0_50px_rgba(0,229,200,0.12)] bg-[#111]">
              <img src={s.src} alt={s.caption} loading="lazy" decoding="async" width={1458} height={812} className="w-full h-auto block" />
            </div>
            <figcaption className="font-sans text-[12px] md:text-[13px] text-white/40 mt-3 pl-1">{s.caption}</figcaption>
          </figure>
        ))}
      </section>

      <section className="px-5 md:px-6 max-w-[1100px] mx-auto mt-16 md:mt-24 grid grid-cols-1 md:grid-cols-[0.9fr_1.1fr] gap-10 md:gap-16">
        <div className="reveal">
          <h2 className="font-display font-bold text-[22px] md:text-[26px] lowercase text-brand-teal mb-4">the challenge</h2>
          <p className="font-sans text-[15px] text-white/70 leading-[1.8]">{cs.challenge}</p>
        </div>
        <div className="reveal">
          <h2 className="font-display font-bold text-[22px] md:text-[26px] lowercase text-brand-teal mb-4">what i built</h2>
          <ul className="flex flex-col gap-4">
            {cs.built.map((b) => (
              <li key={b} className="flex items-start gap-3">
                <span className="w-[7px] h-[7px] rounded-full bg-brand-teal mt-2.5 shrink-0 shadow-[0_0_10px_rgba(0,229,200,0.8)]" />
                <span className="font-sans text-[15px] text-white/80 leading-[1.7]">{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-5 md:px-6 max-w-[1100px] mx-auto mt-16 md:mt-24">
        <div className="reveal mb-8 md:mb-10">
          <p className="font-sans font-medium text-[12px] text-white/35 tracking-[0.3em] uppercase mb-2">// how it works</p>
          <h2 className="font-display font-black text-[clamp(30px,5vw,56px)] lowercase text-glow leading-none">
            <span className="text-white">the </span><span className="text-brand-teal">flow</span>
          </h2>
        </div>
        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {cs.flow.map((f, i) => (
            <li
              key={f.title}
              className="reveal relative bg-black border border-brand-teal/30 rounded-[18px] p-6 shadow-[0_0_25px_rgba(0,229,200,0.08)]"
              style={{ transitionDelay: `${(i % 3) * 0.08}s` }}
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="font-display font-black text-[13px] text-black bg-brand-teal rounded-full w-8 h-8 flex items-center justify-center shrink-0">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display font-bold text-[15px] md:text-[16px] text-white lowercase">{f.title}</h3>
              </div>
              <p className="font-sans text-[14px] text-white/65 leading-[1.7]">{f.desc}</p>
              {i < cs.flow.length - 1 && (
                <ArrowRight size={16} className="hidden lg:block absolute -right-[14px] top-1/2 -translate-y-1/2 text-brand-teal/60" />
              )}
            </li>
          ))}
        </ol>
      </section>

        </>
      )}

      <section className="px-5 md:px-6 max-w-[1100px] mx-auto mt-16 md:mt-24 reveal">
        <div className="rounded-[24px] p-7 md:p-10 bg-gradient-to-br from-[#3b8d81] to-[#7be6d4]">
          <h2 className="font-display font-bold text-[22px] md:text-[26px] lowercase text-black mb-5">the result</h2>
          <ul className="flex flex-col gap-3">
            {cs.outcome.map((o) => (
              <li key={o} className="flex items-start gap-3">
                <CheckCircle2 size={20} className="text-black shrink-0 mt-0.5" />
                <span className="font-sans font-medium text-[15px] text-black/90 leading-[1.6]">{o}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-5 md:px-6 max-w-[1100px] mx-auto mt-14 flex flex-col sm:flex-row gap-4 justify-between items-stretch sm:items-center reveal">
        <a
          href="https://wa.me/923159719629"
          target="_blank"
          rel="noopener noreferrer"
          className="text-center bg-gradient-to-r from-[#c0f5ec] to-[#8edfd1] text-black font-sans font-semibold text-[15px] px-8 py-3 rounded-full hover:scale-105 transition-transform"
        >
          Build something like this
        </a>
        <Link
          to={`/case-studies/${next.slug}`}
          className="flex items-center justify-center gap-2 border border-brand-teal/40 text-brand-teal font-display font-bold text-[13px] lowercase tracking-wider px-6 py-3 rounded-full hover:bg-brand-teal/10 transition-colors"
        >
          next: {next.client} <ArrowRight size={16} />
        </Link>
      </section>
    </div>
  );
};

export default CaseStudy;
