export type CaseStudy = {
  slug: string;
  title: string;
  client: string;
  industry: string;
  summary: string;
  cover: string;
  shots: { src: string; caption: string }[];
  stack: string[];
  challenge: string;
  built: string[];
  flow: { title: string; desc: string }[];
  outcome: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "genius-ai-system",
    title: "Bilingual AI Callers & Messenger Lead Funnel",
    client: "Genius AI System",
    industry: "Lead generation & appointment setting agency (US · Vietnamese-American market)",
    summary:
      "English and Vietnamese AI voice agents that call every new lead, remind, recover no-shows and follow up, an AI receptionist, missed-call callback and a Messenger lead bot — all landing in GoHighLevel.",
    cover: "/cs-genius-1.webp",
    shots: [
      { src: "/cs-genius-1.webp", caption: "Genius AI System platform website" },
      { src: "/cs-genius-2.webp", caption: "Qualification funnel for IUL & annuity agents (Vietnamese market)" },
    ],
    stack: ["GoHighLevel", "Workflows", "Custom Fields", "AI Voice Agents", "Funnels & Surveys", "Calendars", "SMS & Email", "Webhooks"],
    challenge:
      "The agency sells booked appointments to licensed insurance agents. Leads had to be called within minutes, booked, reminded and recovered when they missed a call, without a human dialer. The AI callers were also announcing the wrong appointment times because booking data never reached the voice agent.",
    built: [
      "Qualification funnels and surveys that filter agents by monthly production and team size before they enter the CRM.",
      "Four outbound AI voice agents: Speed-to-Lead Booker, Appointment Reminder, No-Show Recovery and Warm Follow-Up.",
      "A context layer: workflows write the booked time, timezone and lead details into a dedicated custom field right before every call, so the agent always reads real data.",
      "Anti-hallucination rules in every prompt: if a detail is missing, the agent points the lead to their confirmation text instead of guessing.",
      "A 5-day escalating no-show sequence that texts the reschedule link during the call.",
      "Timezone handling between the account, the calendar and each contact.",
    ],
    flow: [
      { title: "Lead comes in", desc: "Meta ad → funnel survey qualifies the agent → contact and opportunity created in GHL." },
      { title: "Speed-to-lead call", desc: "Within minutes the Booker agent calls, qualifies and books straight into the calendar." },
      { title: "Context is loaded", desc: "The workflow writes appointment time and details into the AI context field before each call step." },
      { title: "Confirm & remind", desc: "Confirmation SMS and email, then the Reminder agent calls to confirm and again 45 minutes before." },
      { title: "No-show recovery", desc: "Missed appointment triggers the 5-day Recovery agent sequence with the reschedule link texted live." },
      { title: "Warm follow-up", desc: "Leads that still don't book move to the Warm Follow-Up agent and nurture." },
    ],
    outcome: [
      "Every lead is called and followed up automatically, day and night.",
      "Agents announce the correct appointment time on every call, verified live on confirmation and reminder calls.",
      "The agency runs the whole booking operation from one GHL account.",
    ],
  },
  {
    slug: "fcre",
    title: "Website, Listing Engine & CRM as One System",
    client: "First Commercial Real Estate",
    industry: "Commercial real estate brokerage, Salem, Oregon",
    summary:
      "A Next.js website with its own listing database, a private admin Portal for the team, and a GoHighLevel CRM where every enquiry arrives with its broker, pipeline and automated follow-up already set.",
    cover: "/cs-fcre-home-hero.webp",
    shots: [{ src: "/cs-fcre-home-hero.webp", caption: "FCRE Portal sign-in" }],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase", "Vercel", "Cloudflare", "Google Maps APIs", "GoHighLevel", "Conversation AI"],
    challenge:
      "The brokerage ran an old WordPress site where listings were slow to update and enquiries landed in one inbox. They needed a modern site, a simple way for staff to publish listings, and every lead routed to the broker on that property, without losing years of SEO.",
    built: [
      "A custom website with a listing engine: property search and filters, maps, broker profiles, multi-suite buildings and a language switch.",
      "A private Portal (listings, leads, news, users, light/dark mode) opened inside GoHighLevel through a custom menu link.",
      "Publishing from the Portal: a listing or news post goes live on the website the moment it is published.",
      "Residential listings through the MLS IDX frame for the brokerage's home division.",
      "GoHighLevel pipelines, workflows and branded HTML email templates on a dedicated sending domain, plus A2P-approved SMS.",
      "A Conversation AI chatbot with the brokerage's own knowledge base.",
      "Full technical SEO with every old WordPress URL kept or 301-redirected.",
    ],
    flow: [
      { title: "Publish", desc: "A broker adds a property in the Portal with photos, brochure and assigned brokers." },
      { title: "Live instantly", desc: "The listing appears on the website with its own SEO page and map pin." },
      { title: "Enquiry", desc: "A visitor enquires on a listing, or asks the AI chatbot." },
      { title: "Into GHL", desc: "The contact and a separate opportunity per listing are created in the pipeline." },
      { title: "Routed to the broker", desc: "The listing's broker owns the lead and gets an instant email and SMS alert." },
      { title: "Nurture", desc: "Branded email templates and workflows follow up until the broker takes over." },
    ],
    outcome: [
      "Staff publish listings and news without touching code.",
      "No enquiry goes to the wrong person: each one reaches the broker on that property.",
      "The team works inside GoHighLevel without switching tools.",
      "Build complete and documented in a project completion record and a team operations guide; launch on the main domain scheduled by the client.",
    ],
  },
  {
    slug: "vesta-lending",
    title: "Automated Mortgage Quotes, a Live Pricer & Rate Alerts",
    client: "Vesta Lending",
    industry: "US mortgage lender",
    summary:
      "Every new lead gets a real, live-priced quote within minutes. Bankers price any scenario on demand, and past clients and prospects are watched every week for a better rate — all on GoHighLevel, n8n and the Mortech API.",
    cover: "/cs-vesta-website.webp",
    shots: [{ src: "/cs-vesta-portal-login.webp", caption: "Vesta banker portal sign-in" }],
    stack: ["GoHighLevel", "n8n", "Mortech API", "Webhooks", "Custom Fields", "OTP Verification", "Google Sign-In", "DigitalOcean", "Cloudflare"],
    challenge:
      "The lender's quote survey lived on a third-party platform and every quote was priced by hand. They wanted the survey in GoHighLevel and real rates sent to each lead automatically, while bankers kept full control.",
    built: [
      "A pixel-matched rebuild of the quote survey in GHL, with phone OTP verification and Google sign-in.",
      "Several funnel variants (purchase, refinance, cash-out, HELOC, website survey), each with its own pipeline and opportunity custom fields.",
      "An n8n intake server that validates each lead (required fields, licensed state, loan type) and prices it through the Mortech API.",
      "Smart rate selection: par rate first, otherwise the nearest buydown within a set point limit.",
      "A private, branded web quote page sent by SMS and email, with a 'quote viewed' alert to the banker.",
      "A banker Pricer, a Funded Rate Watch for closed loans and a DreamRate tracker for prospects.",
    ],
    flow: [
      { title: "Lead submits", desc: "A quote funnel creates the contact and opportunity with all loan details." },
      { title: "Sent to the server", desc: "A GHL workflow passes the lead to the n8n intake two minutes later." },
      { title: "Validated", desc: "Missing data or an unlicensed state tags the lead and emails the banker for a manual quote." },
      { title: "Priced", desc: "The scenario goes to Mortech; the best rate, APR, points and payment are saved on the opportunity." },
      { title: "Quote delivered", desc: "A private branded quote link goes out by SMS and email; the banker is alerted when it's opened." },
      { title: "Drip re-pricing", desc: "Fresh quotes on day 3, 7 and 14 until the lead replies or the banker moves the stage." },
    ],
    outcome: [
      "Vesta's bankers start their day with priced leads, a pricer one click away, and a weekly list of clients worth calling — all inside the CRM they already use.",
      "5 lead sources quoted automatically, 8 n8n workflows in production, 0 failed production runs at hand-over.",
      "No lead is lost: anything the engine can't price is flagged to a banker.",
    ],
  },
];
