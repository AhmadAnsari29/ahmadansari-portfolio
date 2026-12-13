import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { SEOHead } from "@/components/SEOHead";

const funnels = [
  { name: "moto fix", category: "Websites", img: "https://storage.googleapis.com/msgsndr/8dmSGNhUVQTKEFw2TBdw/media/690d43281aab934a952fac5b.webp" },
  { name: "plumbing expert", category: "Websites", img: "https://storage.googleapis.com/msgsndr/8dmSGNhUVQTKEFw2TBdw/media/690d4328f9b9bc64d189658b.webp" },
  { name: "dfy solutions", category: "Websites", img: "https://storage.googleapis.com/msgsndr/8dmSGNhUVQTKEFw2TBdw/media/690b8f836917d27b4f9dd125.png" },
  { name: "hl hub solutions", category: "Websites", img: "https://storage.googleapis.com/msgsndr/8dmSGNhUVQTKEFw2TBdw/media/690b9159ffc100c74b3ea415.png" },
  { name: "red rose surgical", category: "Websites", img: "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/8dmSGNhUVQTKEFw2TBdw/media/6a4ec2c3708c41d4df09a948.png" },
  { name: "coach suite pro", category: "Websites", img: "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/8dmSGNhUVQTKEFw2TBdw/media/69e61091c56ad279082063e7.png" },
  { name: "bamboo u", category: "Websites", img: "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/8dmSGNhUVQTKEFw2TBdw/media/6a4ec402eada8c1f45719709.png" },
  { name: "dream auto miami", category: "Websites", img: "https://storage.googleapis.com/msgsndr/BZyOFPCE4bOpnHuq84wk/media/6872ce4ae9e9e5022ac7cf48.png" },
  { name: "dell castilla associates", category: "Websites", img: "https://storage.googleapis.com/msgsndr/BZyOFPCE4bOpnHuq84wk/media/6872cfe8acfd0bb304576de7.png" },
  { name: "priaa capital finance", category: "Websites", img: "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/BZyOFPCE4bOpnHuq84wk/media/68738758e9e9e5d272c88570.png" },
  { name: "apex commercial cleaning", category: "Websites", img: "https://storage.googleapis.com/msgsndr/BZyOFPCE4bOpnHuq84wk/media/68738758e9e9e55251c8856f.png" },
  { name: "mech bot ai", category: "Websites", img: "https://storage.googleapis.com/msgsndr/8dmSGNhUVQTKEFw2TBdw/media/690b8f83dc2a547e487f2b76.png" },
  { name: "mountain muscle", category: "Websites", img: "https://storage.googleapis.com/msgsndr/8dmSGNhUVQTKEFw2TBdw/media/690b8f836917d22d869dd126.png" },
  { name: "lime time", category: "Landing Pages", img: "https://storage.googleapis.com/msgsndr/8dmSGNhUVQTKEFw2TBdw/media/690b8f836fadaa7d295af3ea.png" },
  { name: "quick fix car repair", category: "Websites", img: "https://storage.googleapis.com/msgsndr/8dmSGNhUVQTKEFw2TBdw/media/690b8f83ffc100e0d13e609b.png" },
  { name: "fast co uk", category: "Websites", img: "https://storage.googleapis.com/msgsndr/8dmSGNhUVQTKEFw2TBdw/media/690b8f83d79eed27ad8fc67d.png" },
  { name: "ceo scale suite", category: "Landing Pages", img: "https://storage.googleapis.com/msgsndr/8dmSGNhUVQTKEFw2TBdw/media/690b8f83095b9cb0acd402de.png" },
  { name: "raging agency", category: "Websites", img: "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/8dmSGNhUVQTKEFw2TBdw/media/6a4e95d5adefd85d72cf2d56.png" },
  { name: "study prime", category: "VSL & LM Funnels", img: "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/8dmSGNhUVQTKEFw2TBdw/media/69e612218696a78b8d5df6a0.png" },
  { name: "wajdan co", category: "VSL & LM Funnels", img: "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/8dmSGNhUVQTKEFw2TBdw/media/6a4ec42eeada8c1f45719ac5.png" },
  { name: "real estate", category: "Landing Pages", img: "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/8dmSGNhUVQTKEFw2TBdw/media/6a4eeb65eada8c1f4577342b.png" },
  { name: "saas solutions", category: "Landing Pages", img: "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/8dmSGNhUVQTKEFw2TBdw/media/6a4eeb644ddb4a8e58f31b17.png" },
  { name: "grayson contracting", category: "Websites", img: "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/8dmSGNhUVQTKEFw2TBdw/media/6a4eeb614ddb4a8e58f31afb.png" },
  { name: "produce traders llc", category: "Websites", img: "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/8dmSGNhUVQTKEFw2TBdw/media/6a4eeb5d8b929b11f2ff577e.png" },
  { name: "golf the nines", category: "Landing Pages", img: "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/8dmSGNhUVQTKEFw2TBdw/media/6a4eeb57ac2f159bb08209c5.png" },
  { name: "owsome finance", category: "VSL & LM Funnels", img: "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/8dmSGNhUVQTKEFw2TBdw/media/6a4eeb5cadefd85d72e20869.png" },
  { name: "interior designers", category: "Landing Pages", img: "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/8dmSGNhUVQTKEFw2TBdw/media/6a4eeb5aac2f159bb08209fc.png" },
  { name: "budget bright", category: "Landing Pages", img: "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/8dmSGNhUVQTKEFw2TBdw/media/6a4eeb58708c41d4df105464.png" },
  { name: "voter reachout pro", category: "VSL & LM Funnels", img: "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/8dmSGNhUVQTKEFw2TBdw/media/6a4eeb584fbc0a890646b992.png" },
  { name: "home designs", category: "Websites", img: "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/8dmSGNhUVQTKEFw2TBdw/media/6a4eeb55eada8c1f4577337b.png" },
  { name: "speak ai", category: "VSL & LM Funnels", img: "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/8dmSGNhUVQTKEFw2TBdw/media/6a4eeb57eada8c1f4577338d.png" },
  { name: "clemeno", category: "Landing Pages", img: "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/8dmSGNhUVQTKEFw2TBdw/media/6a4eeb56adefd85d72e20817.png" },
  { name: "clementoris", category: "Websites", img: "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/8dmSGNhUVQTKEFw2TBdw/media/6a4eeb4badefd85d72e20747.png" },
  { name: "wise gateways", category: "VSL & LM Funnels", img: "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/8dmSGNhUVQTKEFw2TBdw/media/6a4eeb544ddb4a8e58f31a57.png" },
  { name: "cbtl oil", category: "Landing Pages", img: "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/8dmSGNhUVQTKEFw2TBdw/media/6a4eeb4beada8c1f457732c1.png" },
  { name: "do yoga", category: "Landing Pages", img: "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/8dmSGNhUVQTKEFw2TBdw/media/6a4eeb4b9c9b37b5fda68e98.png" },
  { name: "maya", category: "Websites", img: "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/8dmSGNhUVQTKEFw2TBdw/media/6a4eeb4b9c9b37b5fda68e9d.png" },
  { name: "dermato clinic", category: "Websites", img: "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/8dmSGNhUVQTKEFw2TBdw/media/6a4eeb4bac2f159bb0820954.png" },
  { name: "climent media", category: "VSL & LM Funnels", img: "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/8dmSGNhUVQTKEFw2TBdw/media/6a4eeb4b48f337357228bce0.png" }
];

const Funnels = () => {
  const [activeTab, setActiveTab] = useState("All");

  useEffect(() => {
    window.scrollTo(0, 0);
    
    // Intersection Observer for reveal animations
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, [activeTab]);

  const tabs = ["All", "Websites", "Landing Pages", "VSL & LM Funnels", "Ai Studio"];

  return (
    <div className="min-h-screen bg-brand-base text-white pb-32 overflow-x-hidden">
      <SEOHead
        title="GoHighLevel Funnels, Landing Pages & VSL Pages | Ahmad Ansari — GHL Funnel Builder"
        description="GoHighLevel funnels, landing pages, VSL funnels and websites built by Ahmad Ansari, GHL funnel builder and GoHighLevel expert."
        canonical="https://ahmadansari.tech/funnels"
      />
      {/* Navigation */}
      <nav className="fixed top-4 left-1/2 -translate-x-1/2 w-[80%] max-w-[1000px] h-[64px] bg-white/5 backdrop-blur-xl border border-white/10 rounded-full z-[100] flex items-center px-8 shadow-[0_4px_30px_rgba(0,0,0,0.1)]">
        <Link 
          to="/" 
          className="flex items-center gap-3 font-display font-bold text-[13px] text-white/70 hover:text-brand-teal transition-all uppercase tracking-widest"
        >
          <ArrowLeft size={16} />
          back to home
        </Link>
      </nav>

      {/* Header */}
      <header className="pt-[180px] pb-[40px] px-6 text-center max-w-[1000px] mx-auto reveal">
        <p className="font-sans font-medium text-[14px] text-white/35 tracking-[0.3em] uppercase mb-4">
          // Explore Work
        </p>
        <h1 className="font-display font-black text-[clamp(40px,7vw,85px)] leading-[1.1] lowercase text-glow mb-8">
          <span className="text-white">a </span>
          <span className="text-brand-teal">showcase</span>
          <span className="text-white"> of my </span><br className="hidden md:block" />
          <span className="text-brand-teal">latest</span>
          <span className="text-white"> projects</span>
        </h1>
      </header>

      {/* Tabs */}
      <div className="flex flex-wrap justify-center gap-4 mb-16 px-6 reveal">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`font-display font-bold text-[13px] tracking-[0.1em] lowercase px-6 py-3 rounded-full transition-all duration-300 border ${
              activeTab === tab
                ? "bg-brand-teal text-black border-brand-teal shadow-[0_0_20px_rgba(0,229,200,0.3)]"
                : "bg-transparent text-white/50 border-white/10 hover:border-brand-teal/50 hover:text-white"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Inventory Grid */}
      <section className="px-6 md:px-12 max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-20">
          {funnels.filter(f => activeTab === "All" || f.category === activeTab).map((funnel, index) => (
            <div key={index} className="flex flex-col gap-6 reveal" style={{ transitionDelay: `${(index % 2) * 0.1}s` }}>
              <div className="sh-image-scroll-box group relative w-full aspect-[16/10] md:h-[380px] overflow-hidden bg-[#111] rounded-[24px] shadow-[0_0_30px_rgba(129,230,217,0.15)] border border-white/5 transition-all duration-500 hover:shadow-[0_0_60px_rgba(129,230,217,0.35)] hover:border-brand-teal/20">
                <img 
                  src={funnel.img} 
                  alt={funnel.name} 
                  className="w-full h-auto block group-hover:translate-y-[calc(-100%+380px)]"
                  style={{ transition: 'transform 8s ease-in-out' }}
                  loading="lazy"
                />
                
                {/* Visual hint overlay */}
                <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
              
              <div className="flex items-center pl-2">
                <h3 className="font-display font-bold text-[22px] text-white tracking-widest lowercase">
                  {funnel.name}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Funnels;
