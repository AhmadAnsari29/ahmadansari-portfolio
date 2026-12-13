import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { SEOHead } from "@/components/SEOHead";

const BASE = "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1400/u_https://vibe.filesafe.space/1783506623027726450/attachments/";

const verifications = [
  { state: "South Carolina (SC)", img: "172a9b8f-641a-40dd-a9dd-0af86756cd83.jpg" },
  { state: "New Hampshire (NH)", img: "9d045b43-93cd-4e9a-9c6f-253ed25b4f25.jpg" },
  { state: "North Carolina (NC)", img: "23ce9451-84ab-480c-bb3c-617ccccb6c51.jpg" },
  { state: "Arizona (AZ)", img: "fd2ead43-18c2-4123-a83f-b8618fac1e2e.jpg" },
  { state: "Tennessee (TN)", img: "5b0be7a1-35a1-4857-acb0-ab51121d3720.jpg" },
  { state: "Vermont (VT)", img: "c11ab762-a0b2-4b01-a4a5-2956eb1df965.jpg" },
];

const A2PVerification = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("in")),
      { threshold: 0.1 }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-brand-base text-white pb-32 overflow-x-hidden">
      <SEOHead
        title="A2P 10DLC Registration in GoHighLevel — Approved Brands & Campaigns | Ahmad Ansari"
        description="Approved A2P 10DLC brand and campaign registrations completed by Ahmad Ansari for GoHighLevel clients across the US, for maximum SMS deliverability."
        canonical="https://ahmadansari.tech/a2p-verification"
      />

      <nav className="fixed top-4 left-1/2 -translate-x-1/2 w-[90%] md:w-[80%] max-w-[1000px] h-[64px] bg-white/5 backdrop-blur-xl border border-white/10 rounded-full z-[100] flex items-center justify-between px-6 md:px-8 shadow-[0_4px_30px_rgba(0,0,0,0.1)]">
        <Link to="/" className="flex items-center gap-3 font-display font-bold text-[13px] text-white/70 hover:text-brand-teal transition-all uppercase tracking-widest">
          <ArrowLeft size={16} />
          back to home
        </Link>
        <span className="font-sans text-[12px] text-white/40 tracking-wider">{verifications.length} verifications</span>
      </nav>

      <header className="pt-[160px] md:pt-[180px] pb-[50px] px-6 text-center max-w-[1000px] mx-auto reveal">
        <p className="font-sans font-medium text-[14px] text-white/35 tracking-[0.3em] uppercase mb-4">// A2P Compliance</p>
        <h1 className="font-display font-black text-[clamp(40px,7vw,85px)] leading-[1.1] lowercase text-glow mb-6">
          <span className="text-white">verified & </span>
          <span className="text-brand-teal">compliant</span>
        </h1>
        <p className="font-sans text-[15px] text-white/60 leading-[1.75] max-w-[620px] mx-auto">
          Fully registered and approved A2P 10DLC brands and campaigns, set up so every message reaches the inbox and stays compliant with carrier rules.
        </p>
      </header>

      <section className="px-6 md:px-12 max-w-[1300px] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {verifications.map((v, i) => (
            <a
              key={v.img}
              href={BASE + v.img}
              target="_blank"
              rel="noopener noreferrer"
              className="group reveal block rounded-[24px] overflow-hidden bg-[#0a0a0a] border border-brand-teal/20 shadow-[0_0_30px_rgba(0,229,200,0.08)] transition-all duration-300 hover:-translate-y-2 hover:border-brand-teal/60 hover:shadow-[0_0_40px_rgba(0,229,200,0.2)]"
              style={{ transitionDelay: `${(i % 3) * 0.08}s` }}
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#111]">
                <img
                  src={BASE + v.img}
                  alt={`${v.state} — A2P 10DLC campaign approved`}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <span className="absolute bottom-3 left-3 flex items-center gap-1.5 bg-black/80 border border-brand-teal/50 text-brand-teal font-sans font-semibold text-[11px] tracking-wider uppercase px-3 py-1 rounded-full">
                  <ShieldCheck size={13} /> approved
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-display font-bold text-[16px] text-white lowercase tracking-wide group-hover:text-brand-teal transition-colors">
                  {v.state} — A2P verified
                </h3>
              </div>
            </a>
          ))}
        </div>

        <div className="text-center mt-20 reveal">
          <a
            href="https://wa.me/923159719629"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#c0f5ec] to-[#8edfd1] text-black font-sans font-semibold text-[15px] px-[32px] py-[12px] rounded-full hover:scale-105 transition-transform"
          >
            Get your A2P approved
          </a>
        </div>
      </section>
    </div>
  );
};

export default A2PVerification;
