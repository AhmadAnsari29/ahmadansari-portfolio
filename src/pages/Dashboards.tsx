import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { SEOHead } from "@/components/SEOHead";

const BASE = "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1400/u_https://vibe.filesafe.space/1783506623027726450/attachments/";

const dashboards = [
  { title: "free franchise broker dashboard", desc: "Call tracking, appointments and tasks in the brand's gold and navy.", img: "/dash-ffb-dashboard.webp" },
  { title: "close with mau dashboard", desc: "Opportunity status, value, funnel and stage distribution in orange and navy.", img: "/dash-closewithmau.webp" },
  { title: "vesta lending pricer", desc: "Custom pricing tool inside GHL: live rates, points and lender comparison.", img: "/dash-vesta-pricer.webp" },
  { title: "vesta lending login page", desc: "Branded split-screen sign-in with Google login.", img: "/dash-vesta-login.webp" },
  { title: "free franchise broker login", desc: "White-label sign-in with gold gradient buttons and language switch.", img: "/dash-ffb-login.webp" },
  { title: "simple lead gen login", desc: "Custom branded login with logo, language picker and orange accents.", img: "/dash-slg-login.webp" },
  { title: "orange themed dashboard", desc: "Opportunity tracking, funnel stages and conversion metrics.", img: BASE + "80913590-4ac7-4f5b-95af-e3458575db93.webp" },
  { title: "navy & teal crm dashboard", desc: "Opportunity metrics and stage distribution with branded headers.", img: BASE + "ba4afa95-db6c-417f-b6ac-94752437382f.webp" },
  { title: "maroon branded dashboard", desc: "Branded sidebar, opportunity status donut and conversion rates.", img: BASE + "7f7e19dd-4558-4894-80c8-d37bc43ee6b5.jpg" },
  { title: "white-label site builder", desc: "Fully white-labeled builder with dark theme and custom branding.", img: BASE + "2866069c-8f34-473e-98e9-2a69ed32c419.webp" },
  { title: "branded login page", desc: "Custom login screen with orange and gold brand colors.", img: BASE + "1039fec2-9cb3-4c01-938c-d1965dc92108.webp" },
  { title: "gold & olive dashboard", desc: "Warm-toned CRM dashboard with opportunity status overview.", img: BASE + "f6d048bf-cf22-42f3-93dc-69024aee174f.webp" },
  { title: "coach suite pro dashboard", desc: "Purple branded dashboard with total opportunity overview.", img: BASE + "ebf94de9-e69e-44bd-8312-e52a33f52c7b.jpg" },
  { title: "web resources dashboard", desc: "Purple theme with opportunity status metrics.", img: BASE + "9c00df90-057e-457a-ab05-d3831ddfce9f.webp" },
  { title: "web developer dashboard", desc: "Navy and cream layout focused on appointment tracking.", img: BASE + "6f6d612d-b559-4f16-b003-5286e3a2355a.webp" },
  { title: "green branded login page", desc: "Custom login page with company logo placement.", img: BASE + "704c3456-5436-4ba3-901d-e44a4dcc173c.webp" },
];

const Dashboards = () => {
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
        title="Custom GoHighLevel Dashboards, Client Portals & White-Label Login Pages | Ahmad Ansari"
        description="Custom GoHighLevel dashboards, client and banker portals, branded login pages and white-label CRM experiences built by Ahmad Ansari, GHL developer."
        canonical="https://ahmadansari.tech/dashboards"
      />

      <nav className="fixed top-4 left-1/2 -translate-x-1/2 w-[90%] md:w-[80%] max-w-[1000px] h-[64px] bg-white/5 backdrop-blur-xl border border-white/10 rounded-full z-[100] flex items-center justify-between px-6 md:px-8 shadow-[0_4px_30px_rgba(0,0,0,0.1)]">
        <Link to="/" className="flex items-center gap-3 font-display font-bold text-[13px] text-white/70 hover:text-brand-teal transition-all uppercase tracking-widest">
          <ArrowLeft size={16} />
          back to home
        </Link>
        <span className="font-sans text-[12px] text-white/40 tracking-wider">{dashboards.length} showcases</span>
      </nav>

      <header className="pt-[160px] md:pt-[180px] pb-[50px] px-6 text-center max-w-[1000px] mx-auto reveal">
        <p className="font-sans font-medium text-[14px] text-white/35 tracking-[0.3em] uppercase mb-4">// White-Label Branding</p>
        <h1 className="font-display font-black text-[clamp(40px,7vw,85px)] leading-[1.1] lowercase text-glow mb-6">
          <span className="text-white">custom </span>
          <span className="text-brand-teal">dashboards</span>
        </h1>
        <p className="font-sans text-[15px] text-white/60 leading-[1.75] max-w-[620px] mx-auto">
          Brand-first CRM experiences: custom GoHighLevel dashboards and login pages that match your business colors and show the numbers that matter.
        </p>
      </header>

      <section className="px-6 md:px-12 max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-14">
          {dashboards.map((d, i) => (
            <a
              key={d.img}
              href={d.img}
              target="_blank"
              rel="noopener noreferrer"
              className="group reveal flex flex-col gap-5"
              style={{ transitionDelay: `${(i % 2) * 0.1}s` }}
            >
              <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#111] rounded-[24px] border border-white/5 shadow-[0_0_30px_rgba(129,230,217,0.15)] transition-all duration-500 group-hover:shadow-[0_0_60px_rgba(129,230,217,0.35)] group-hover:border-brand-teal/20">
                <img
                  src={d.img}
                  alt={d.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="pl-2">
                <h3 className="font-display font-bold text-[20px] text-white tracking-widest lowercase group-hover:text-brand-teal transition-colors">{d.title}</h3>
                <p className="font-sans text-[14px] text-white/50 mt-1">{d.desc}</p>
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
            Get your branded dashboard
          </a>
        </div>
      </section>
    </div>
  );
};

export default Dashboards;
