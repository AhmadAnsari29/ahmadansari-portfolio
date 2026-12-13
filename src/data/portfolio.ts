export type PortfolioLink = { label: string; url: string };
export type PortfolioItem = {
  name: string;
  category: Category;
  summary: string;
  tags: string[];
  links?: PortfolioLink[];
  caseStudy?: string; // slug in caseStudies
  featured?: boolean;
};

export type Category =
  | "Portals & Custom Apps"
  | "Websites & Funnels"
  | "CRM & Automation"
  | "AI & Messaging"
  | "E-commerce";

export const categories: Category[] = [
  "Portals & Custom Apps",
  "Websites & Funnels",
  "CRM & Automation",
  "AI & Messaging",
  "E-commerce",
];

const site = (url: string, label = "Website"): PortfolioLink => ({ label, url });

export const portfolio: PortfolioItem[] = [
  // ---------- Featured ----------
  {
    name: "FCRE — First Commercial Real Estate",
    category: "Portals & Custom Apps",
    summary:
      "Full website rebuild for an Oregon commercial real estate firm, with a live listing engine, a news section and a secure client portal.",
    tags: ["Website", "Listing engine", "Client portal", "GHL"],
    links: [site("https://new.firstcommercialoregon.com"), site("https://portal.firstcommercialoregon.com", "Portal login")],
    caseStudy: "fcre",
    featured: true,
  },
  {
    name: "Genius AI System",
    category: "AI & Messaging",
    summary:
      "AI automation platform on GoHighLevel — AI agents, voice, booking and follow-up flows packaged as a product, with its own branded front end.",
    tags: ["AI agents", "Voice AI", "SaaS", "GHL"],
    links: [site("https://geniusaisystem.com"), site("https://vn.geniusaisystem.com", "Platform")],
    caseStudy: "genius-ai-system",
    featured: true,
  },
  {
    name: "Bigist Financial Services",
    category: "Portals & Custom Apps",
    summary:
      "Website for a Gambian money-transfer and bureau de change company, plus a Teller Portal where branch tellers record sendings, payouts and collections and customers get WhatsApp receipts.",
    tags: ["Website", "Teller portal", "WhatsApp receipts", "Role-based access"],
    links: [site("https://bigist.maronganalytica.ae"), site("https://bigistteller.maronganalytica.ae", "Teller Portal")],
    featured: true,
  },
  {
    name: "Vesta Lending",
    category: "Portals & Custom Apps",
    summary:
      "Mortgage quote survey rebuilt in GoHighLevel, a Quick Pricer and an automatic PDF quote sendout powered by a pricing API through n8n, plus lead-platform integration.",
    tags: ["Quote survey", "Pricing API", "n8n", "Banker portal"],
    links: [site("https://portal.vestalending.com", "Portal login")],
    caseStudy: "vesta-lending",
    featured: true,
  },

  // ---------- Portals & custom apps ----------
  {
    name: "ProspectFlow",
    category: "Portals & Custom Apps",
    summary: "My own B2B sales-intelligence web app for finding and qualifying prospects.",
    tags: ["React", "Full stack", "Product"],
  },
  {
    name: "Rental & Property Management System",
    category: "Portals & Custom Apps",
    summary: "Short-stay and long-term rental management across multiple compounds, built on TakeApp and GoHighLevel.",
    tags: ["TakeApp", "GHL", "Bookings"],
  },
  {
    name: "Cold-Calling Call Outcome System",
    category: "CRM & Automation",
    summary: "Cold-calling system where each call outcome triggers the right SMS campaign and caller follow-up tasks.",
    tags: ["Workflows", "SMS", "Caller tasks"],
  },

  // ---------- Websites & funnels ----------
  {
    name: "Yonna Forex Bureau",
    category: "Websites & Funnels",
    summary: "Premium multi-page website revamp for a Gambian money-transfer operator.",
    tags: ["Website", "Finance"],
    links: [site("https://yonnaforexbureau.com")],
  },
  {
    name: "Free Franchise Broker",
    category: "Websites & Funnels",
    summary: "Hand-coded website rebuild in GoHighLevel, lead nurture sequences and a testimonial system.",
    tags: ["Website", "Nurture", "Testimonials"],
    links: [site("https://freefranchisebroker.com")],
  },
  {
    name: "Gamma Horizon Solutions",
    category: "Websites & Funnels",
    summary: "Real estate investor website, A2P registration and lead automations.",
    tags: ["Website", "A2P", "Automation"],
    links: [site("https://gammahorizonsolutions.com")],
  },
  {
    name: "D.W. Group — Shared Equity VSL",
    category: "Websites & Funnels",
    summary: "Video sales letter funnel for a no-deposit first-home shared-equity program.",
    tags: ["VSL funnel", "GHL"],
    links: [site("https://sharedequity.davidwillardsgroup.com", "Funnel")],
  },
  {
    name: "Gator Painting",
    category: "Websites & Funnels",
    summary: "Painting company website built in the GHL builder, with domain setup.",
    tags: ["Website", "Local service"],
    links: [site("https://gatorpainting.com")],
  },
  {
    name: "EPG Home Buyers",
    category: "Websites & Funnels",
    summary: "As-is home-buyer website for the Chicago area.",
    tags: ["Website", "Real estate"],
    links: [site("https://epghomebuyers.com")],
  },
  {
    name: "Blueprint Partners",
    category: "Websites & Funnels",
    summary: "Investor website, CRM and A2P setup for a home-buying company.",
    tags: ["Website", "CRM", "A2P"],
    links: [site("https://selltoblueprint.com")],
  },
  {
    name: "EZ Home Buyers",
    category: "Websites & Funnels",
    summary: "Website rebrand, A2P registration and core automations.",
    tags: ["Website", "A2P", "Automation"],
    links: [site("https://ezhomebuyersil.com")],
  },
  {
    name: "GV Premier Housing & HG Equity Group",
    category: "Websites & Funnels",
    summary: "Websites, CRM, A2P and automations for two real estate investment companies.",
    tags: ["Website", "CRM", "A2P"],
    links: [site("https://gvpremierhousing.com")],
  },
  {
    name: "First Choice Windows & Doors",
    category: "Websites & Funnels",
    summary: "Website, CRM and A2P package for a Chicagoland window-installation company.",
    tags: ["Website", "CRM", "A2P"],
    links: [site("https://firstchoicewindowschicago.com")],
  },
  {
    name: "Simple Lead Gen",
    category: "Websites & Funnels",
    summary: "Real estate lead-generation SaaS website and client login.",
    tags: ["SaaS site", "Login portal"],
    links: [site("https://simpleleadgen.co")],
  },
  {
    name: "Close With Mau — Pre-foreclosure Page",
    category: "Websites & Funnels",
    summary: "Landing page for pre-foreclosure sellers, fed by direct mail and QR codes.",
    tags: ["Landing page", "Direct mail", "QR"],
    links: [site("https://closewithmau.com/foreclosure", "Page")],
  },
  {
    name: "Next Chapter Home Solutions",
    category: "Websites & Funnels",
    summary: "Real estate investing website, CRM, A2P and form automation.",
    tags: ["Website", "CRM", "A2P"],
  },
  {
    name: "Prairie State Home Buyers",
    category: "Websites & Funnels",
    summary: "Home-buyer website and approved A2P registration.",
    tags: ["Website", "A2P"],
  },
  {
    name: "The Gramer Group",
    category: "Websites & Funnels",
    summary: "Website, CRM and A2P for a real estate company.",
    tags: ["Website", "CRM", "A2P"],
  },
  {
    name: "David Plata — eXp Realty",
    category: "Websites & Funnels",
    summary: "Realtor website and A2P registration.",
    tags: ["Website", "A2P"],
  },
  {
    name: "Mercury Legacy",
    category: "Websites & Funnels",
    summary: "Website redesign, workflow audit and nurture campaign.",
    tags: ["Redesign", "Audit", "Nurture"],
  },
  {
    name: "Blue Finn Company",
    category: "Websites & Funnels",
    summary: "Premium corporate website and GHL sub-account for a seafood company.",
    tags: ["Website", "Corporate"],
  },
  {
    name: "Absolut Ambassador Applications",
    category: "Websites & Funnels",
    summary: "Custom HTML application pages with embedded GHL forms for brand ambassador programs.",
    tags: ["Custom HTML", "Forms"],
  },
  {
    name: "AM Trading",
    category: "Websites & Funnels",
    summary: "Forex mentorship website.",
    tags: ["Website", "Education"],
  },
  {
    name: "CM Retirement Solutions",
    category: "Websites & Funnels",
    summary: "Website and multi-step retirement strategy questionnaire on GoHighLevel.",
    tags: ["Website", "Survey", "Forms"],
    links: [site("https://cmretirementsolutions.com")],
  },

  // ---------- CRM & automation ----------
  {
    name: "ADS Smart Home Solutions",
    category: "CRM & Automation",
    summary: "Sales pipeline, calendars and workflows for a smart-home installer.",
    tags: ["Pipeline", "Calendars", "Workflows"],
  },
  {
    name: "Jedi Services",
    category: "CRM & Automation",
    summary: "Fixes to a live GHL account from an audit — phased cleanup of workflows and setup.",
    tags: ["Audit fixes", "Workflows"],
  },
  {
    name: "Prestige & Co",
    category: "CRM & Automation",
    summary: "UK phone system and call routing inside a GHL sub-account.",
    tags: ["Phone system", "Call routing"],
  },
  {
    name: "Web Loft Designs",
    category: "CRM & Automation",
    summary: "CRM migration from Brevo to GoHighLevel.",
    tags: ["Migration", "Brevo"],
  },
  {
    name: "Energy Cost Experts",
    category: "CRM & Automation",
    summary: "Voicemail drop and SMS outreach campaigns.",
    tags: ["Voicemail drops", "SMS"],
  },
  {
    name: "Rosenthal IP Law",
    category: "CRM & Automation",
    summary: "Phone setup and A2P registration for a law firm.",
    tags: ["Phone", "A2P"],
  },
  {
    name: "Magento → ActiveCampaign Reminders",
    category: "CRM & Automation",
    summary: "SKU-driven replacement-reminder emails triggered from Magento 2 orders.",
    tags: ["Magento", "ActiveCampaign", "API"],
  },
  {
    name: "Living Vision (GOYOW)",
    category: "CRM & Automation",
    summary: "Quiz funnel with archetype-based email journeys.",
    tags: ["Quiz", "Email journeys"],
  },
  {
    name: "Cold Outreach Engine",
    category: "CRM & Automation",
    summary: "My own n8n-automated cold email engine with tracking and backups.",
    tags: ["n8n", "Email"],
  },

  // ---------- AI & messaging ----------
  {
    name: "IL Home Tour",
    category: "AI & Messaging",
    summary: "Instagram auto-posting and comment-to-lead capture into GoHighLevel.",
    tags: ["Instagram", "Lead capture"],
    links: [site("https://ilhometour.com")],
  },
  {
    name: "Instagram → ManyChat → Follow Up Boss",
    category: "AI & Messaging",
    summary: "Comment-to-DM automations that capture emails and push leads to Follow Up Boss for realtors.",
    tags: ["ManyChat", "Follow Up Boss", "Instagram"],
  },
  {
    name: "Njie Charah — WhatsApp Sales",
    category: "AI & Messaging",
    summary: "WhatsApp sales automation for a footwear and clothing retailer on ManyChat.",
    tags: ["WhatsApp", "ManyChat"],
  },

  // ---------- E-commerce ----------
  {
    name: "PawLab",
    category: "E-commerce",
    summary: "Black Friday email-signup landing page and thank-you page on Shopify.",
    tags: ["Shopify", "Landing page"],
    links: [site("https://pawlab.com.au")],
  },
  {
    name: "Aerova",
    category: "E-commerce",
    summary: "My own Shopify store, set up and taken live on its domain.",
    tags: ["Shopify"],
    links: [site("https://aerova.pk")],
  },
  {
    name: "Take App × Wave Payments",
    category: "E-commerce",
    summary: "Mobile-money (Wave) payment setup and verification flow for Take App stores.",
    tags: ["Take App", "Payments"],
  },
];
