import fcrePortalLogin from "@/assets/fcre-portal-login.webp";
// Full long-form case studies (FCRE and Vesta Lending), from Ahmad's case study documents.

export type Img = { src: string; caption: string; w: number; h: number; light?: boolean };

export type Block =
  | { type: "h"; kicker?: string; title: string; intro?: string }
  | { type: "p"; text: string }
  | { type: "list"; items: string[]; title?: string }
  | { type: "stats"; items: { v: string; l: string }[] }
  | { type: "table"; head: string[]; rows: string[][]; title?: string }
  | { type: "steps"; items: { title: string; desc: string }[]; title?: string; note?: string }
  | { type: "img"; img: Img }
  | { type: "gallery"; items: Img[]; cols?: 2 | 3 }
  | { type: "tags"; items: string[]; title?: string }
  | { type: "cards"; items: { title: string; items: string[] }[] }
  | { type: "callout"; text: string };

export type CaseStudyDetail = {
  links?: { label: string; url: string; note?: string }[];
  showcase?: Img[];
  meta: { label: string; value: string }[];
  stats: { v: string; l: string }[];
  sections: Block[];
};

const C = "/cs-";

export const caseStudyDetails: Record<string, CaseStudyDetail> = {
  "genius-ai-system": {
    links: [
      { label: "Website", url: "https://geniusaisystem.com" },
      { label: "Platform", url: "https://vn.geniusaisystem.com" },
    ],
    showcase: [
      { src: C + "genius-1.webp", caption: "Genius AI System — platform website", w: 1458, h: 812 },
      { src: C + "genius-2.webp", caption: "Vietnamese-market funnel feeding the AI callers", w: 1458, h: 812 },
    ],
    meta: [
      { label: "Client", value: "Genius AI System, Houston, TX — lead generation and appointment setting for US small businesses, much of it Vietnamese-American" },
      { label: "My role", value: "Lead GoHighLevel and AI automation developer: voice agents, workflows, Messenger bot and language routing, with the client's Vietnamese team on prompts and testing" },
      { label: "Markets", value: "English (US) and Vietnamese, each in its own GHL sub-account with its own number, calendar, knowledge base and agents" },
      { label: "Stack", value: "GoHighLevel Voice AI, Conversation AI, Workflows, Calendars, Custom Fields; Knock Knock; Retell AI with native ElevenLabs Vietnamese voices; Facebook Messenger and Instant Forms" },
    ],
    stats: [
      { v: "2", l: "languages, EN + VN" },
      { v: "4", l: "outbound lifecycle agents" },
      { v: "24/7", l: "AI receptionist" },
      { v: "5 min", l: "missed-call AI callback" },
      { v: "3", l: "voice platforms used" },
    ],
    sections: [
      { type: "h", kicker: "01 · challenge", title: "the challenge" },
      { type: "list", items: [
        "Speed to lead — leads from ads, funnels and Messenger went cold because nobody called within minutes, and after-hours leads waited a day.",
        "No-shows and silence — booked calls had no reminder calls and no-shows had no recovery.",
        "Missed calls to the business line were simply lost.",
        "Language — half the audience prefers Vietnamese, with culturally polite pronouns, not a translated English script.",
        "One source of truth — every conversation, booking and call result had to land in GHL.",
      ] },
      { type: "h", kicker: "02 · what i built", title: "what i built" },
      { type: "table", head: ["Component", "Language", "What it does"], rows: [
        ["Agent A: Speed-to-Lead", "EN + VN", "Calls every new lead who has not booked within minutes and books the strategy call"],
        ["Agent B: Appointment Reminder", "EN + VN", "Calls the day before and shortly before the call — reminder only, no pitch"],
        ["Agent C: No-Show Recovery", "EN + VN", "A short sequence of calls over several days to rebook without guilt or pressure"],
        ["Agent D: Post-Call Follow-Up", "EN + VN", "No-pressure follow-up on day 1, 3 and 7 after a showed call"],
        ["Inbound AI Receptionist", "EN (Megan) + VN (Lucia)", "Answers the line, answers from the knowledge base, qualifies, books, takes messages and alerts the founder"],
        ["Missed-Call Text Back + AI Callback", "EN + VN", "Texts a booking link, waits 5 minutes, then the AI calls back if the lead still has not booked"],
        ["Messenger AI Lead Bot", "VN (+ EN)", "Chats in Messenger, captures name, phone and email, books, and hands unbooked leads to Agent A"],
        ["Language-routing opt-in funnel", "EN / VN", "A Preferred Language field sends each lead to the matching agent"],
        ["Knowledge bases", "EN + VN", "One universal knowledge base per language so the agents serve any industry"],
        ["Retell AI rebuild", "VN first, then EN", "Six Vietnamese agents rebuilt on Retell for a more natural voice (in progress)"],
      ] },
      { type: "h", kicker: "03 · flow", title: "how it all connects", intro: "Every lead source ends in a booked strategy call on the GHL calendar; from there the reminder, no-show and follow-up agents take over. All agents write AI Call Result and AI Call Summary, and an Outcome Router workflow moves the pipeline stage and tags." },
      { type: "steps", items: [
        { title: "Lead sources", desc: "Funnel form, Facebook lead form, Messenger chat, missed call." },
        { title: "Language routing", desc: "Preferred Language field picks the EN or VN sub-account and agent." },
        { title: "Speed-to-lead", desc: "Agent A calls within minutes and books the strategy call." },
        { title: "Remind & recover", desc: "Agent B reminds; Agent C rebooks no-shows; Agent D follows up." },
        { title: "Outcome router", desc: "Call result and summary update the pipeline, tags and tasks." },
      ] },
      { type: "h", kicker: "04 · outbound", title: "outbound AI callers" },
      { type: "cards", items: [
        { title: "the lifecycle agents", items: [
          "Agent A fires on a form or Messenger lead without a booking; checks booked, DNC and phone first; up to 3 tries over 3 days; voicemail + booking-link text.",
          "Agent B saves the appointment time and timezone, calls the day before and shortly before; confirms only, never pitches.",
          "Agent C calls on day 1, 2, 3 and 5 after a no-show with a reschedule link, friendly and guilt-free.",
          "Agent D follows up on day 1, 3 and 7 after a showed call.",
        ] },
        { title: "guardrails on every agent", items: [
          "Voicemail and IVR detection with auto hang-up — one message max, end within 20 seconds.",
          "Maximum call length per agent (3–5 minutes in English).",
          "Calls only between 8 AM and 8 PM in the lead's timezone.",
          "QA gated behind a test tag; replaced by a has-phone check at go-live.",
        ] },
      ] },
      { type: "h", kicker: "05 · inbound", title: "AI receptionist & missed calls", intro: "Megan (English) and Lucia (Vietnamese) answer around the clock: knowledge-base answers, returning-caller recognition, annuity qualification, booking or messages." },
      { type: "callout", text: "Callback alert: when a caller asks for the founder, a callback or a message, the agent runs a dedicated action — a task, a team email and a text to the founder with the AI's call summary. The agent never promises a callback unless that action ran." },
      { type: "steps", title: "Missed-call text back + AI callback", items: [
        { title: "Call missed", desc: "Busy, no-answer, voicemail or cancelled." },
        { title: "Text the link", desc: "Booking link sent right away." },
        { title: "Wait 5 minutes", desc: "Stops as soon as the caller replies." },
        { title: "Check booking", desc: "Has the caller booked yet?" },
        { title: "AI calls back", desc: "\u201cHi, this is Megan from Genius AI System — we just missed your call.\u201d" },
      ] },
      { type: "h", kicker: "06 · messenger", title: "Messenger AI lead funnel", intro: "Click-to-Messenger ads from the Vietnamese Page, built natively in GHL Conversation AI so every chat, contact and booking stays in the CRM." },
      { type: "list", items: [
        "Three ways in: a Messenger chat from an ad, a Facebook Instant Form inside Messenger, or a funnel lead who did not book (followed up by text, email and the AI caller because of Meta's 24-hour rule).",
        "The bot collects name, phone and email, reads them back to confirm, then books on the Vietnamese calendar — Vietnamese only, same pronoun rules, approved pricing only.",
        "When a phone number is saved without a booking, a workflow waits 5 minutes, opens a Messenger Lead – Not Booked opportunity and starts Agent A in Vietnamese. No lead is ever called twice.",
      ] },
      { type: "h", kicker: "07 · platforms", title: "Knock Knock → GHL Voice AI → Retell AI" },
      { type: "table", head: ["Phase", "Platform", "Why"], rows: [
        ["1", "Knock Knock", "First inbound/outbound and demo agents; limited to one calendar per account"],
        ["2", "GHL native Voice AI", "Agents, workflows, calendars and data together; EN and VN callers live in late November 2026"],
        ["3", "Retell AI (in progress)", "More native Vietnamese voices (ElevenLabs), back-channel sounds, noise cancellation and post-call analysis; beats GHL's one-AI-call-per-number-per-day limit"],
      ] },
      { type: "h", kicker: "08 · results", title: "results" },
      { type: "list", items: [
        "Every new lead gets a call within minutes, in their own language, seven days a week inside the calling window.",
        "Booked calls get reminders, no-shows get recovery, showed calls get follow-up — no manual work for the sales team.",
        "Missed calls are texted and called back instead of lost, and the founder is alerted on every callback request.",
        "Messenger leads flow into the same pipeline and AI caller as funnel leads; machine detection stopped wasted minutes.",
      ] },
      { type: "h", kicker: "09 · lessons", title: "lessons learned" },
      { type: "list", items: [
        "Verify in the UI, not the success message — GHL can report success for a step that did nothing.",
        "Remove test gates the same day testing is approved.",
        "Appointment data only exists on appointment triggers — re-trigger through a status change, not a manual add.",
        "Know platform limits before promising — the one-call-per-day limit shaped every cadence.",
      ] },
    ],
  },

  fcre: {
    links: [
      { label: "Website", url: "https://new.firstcommercialoregon.com" },
      { label: "Portal login", url: "https://portal.firstcommercialoregon.com", note: "staff only" },
    ],
    showcase: [
      { src: fcrePortalLogin, caption: "FCRE Portal login — portal.firstcommercialoregon.com", w: 907, h: 477 },
      { src: C + "fcre-home-hero.webp", caption: "Website — new.firstcommercialoregon.com", w: 1512, h: 795 },
    ],
    meta: [
      { label: "Client", value: "First Commercial Real Estate Services, LLC, Salem, Oregon" },
      { label: "Industry", value: "Commercial real estate brokerage, with a residential arm (FCRE Home)" },
      { label: "My role", value: "Developer and GoHighLevel implementer: website, listing engine, Portal, database, CRM, workflows, email, phone, migration and SEO" },
      { label: "Timeline", value: "November to December 2026 — walkthrough Nov 18, three extra features Nov 23, handover Dec 2" },
      { label: "Status at handover", value: "Build complete on a private preview address; public launch on the main domain scheduled by the client for late December 2026" },
    ],
    stats: [
      { v: "61", l: "listings published" },
      { v: "538", l: "listing photos" },
      { v: "43", l: "news posts" },
      { v: "6", l: "lead forms" },
      { v: "4", l: "languages" },
      { v: "3", l: "CRM pipelines" },
      { v: "7", l: "workflows" },
      { v: "7", l: "email templates" },
      { v: "19", l: "custom fields" },
      { v: "134", l: "pages in the sitemap" },
    ],
    sections: [
      { type: "h", kicker: "01 · overview", title: "the project in one page", intro: "FCRE is a full-service commercial brokerage serving the Willamette Valley since 2003. Its previous website ran on WordPress. The project replaced it with a system the firm owns: a new website, a listing database with its own search, a private Portal where staff publish listings and news without a developer, and a GoHighLevel CRM that receives every enquiry." },
      {
        type: "cards",
        items: [
          { title: "What makes it one system", items: [
            "One place to publish — a listing entered in the Portal becomes a complete public page, joins the search, the map and the sitemap, and routes its leads to its own broker.",
            "No lost leads — every form is saved in the database first, then sent to the CRM, so an enquiry survives even if the CRM is unreachable.",
            "Each broker gets their own leads — the contact and opportunity are assigned to the listing's broker, who is alerted by email and text.",
            "The firm owns its data — listings live in FCRE's own database instead of a third-party listing embed.",
          ] },
        ],
      },

      { type: "h", kicker: "02 · the brief", title: "the brief", intro: "A full rebuild on a headless stack, with the hard rule that the commercial listing engine be built, not embedded: the office coordinator should add a property in the Portal and have a complete, search-ready listing page publish itself." },
      {
        type: "table",
        head: ["Requirement", "What it meant in practice"],
        rows: [
          ["A website FCRE controls", "Home, About, a Services hub with six service pages, Properties, a page per listing, valuation, Resources, News, FCRE Home, Contact and legal pages."],
          ["A listing engine of its own", "FCRE's listings in FCRE's database, with keyword search, filters, sorting, a map, galleries, brochures and an enquiry form on every listing."],
          ["A Portal for non-technical staff", "Add, edit, archive and publish listings and news from a browser, with roles and an activity log."],
          ["Everything lands in the CRM", "Every form creates or updates a GoHighLevel contact, opens an opportunity in the right pipeline and starts the right workflow."],
          ["Keep what Google already knows", "Old listing and article addresses kept or redirected, so rankings survive the move."],
          ["Residential stays compliant", "Homes shown through the regional MLS's own search frame. MLS data is never copied, translated or passed to AI."],
        ],
      },
      { type: "list", title: "Constraints that shaped the build", items: [
        "A fixed deadline of December 31, 2026, with the old site live on the main domain until launch day.",
        "More than sixty live listings and a newsletter archive to move without breaking links.",
        "Eight brokers, some working in pairs, each expecting their own leads.",
        "A regional MLS agreement that limits what may be done with residential listing data.",
      ] },
      { type: "img", img: { src: C + "fcre-figures.webp", caption: "Home page figures band — listing and broker counts are read live from the database.", w: 1586, h: 992 } },

      { type: "h", kicker: "03 · architecture", title: "how the system is connected", intro: "Four services, one job each. Supabase is the record of property. GoHighLevel is the record of people. The website sits between them, and the Portal is how the team feeds it." },
      { type: "img", img: { src: C + "fcre-architecture.webp", caption: "System flow — the numbers follow one enquiry from the visitor to the broker.", w: 1540, h: 918, light: true } },
      { type: "steps", title: "The path of one enquiry", items: [
        { title: "Form sent", desc: "Two quiet spam checks run first." },
        { title: "Saved in Supabase", desc: "Stored before anything else happens." },
        { title: "Contact in CRM", desc: "Tags, fields, note, broker as owner." },
        { title: "Opportunity opens", desc: "First stage of the matching pipeline." },
        { title: "Workflows run", desc: "Visitor confirmation, broker email + text." },
      ] },
      {
        type: "table",
        head: ["Service", "Its job", "Talks to"],
        rows: [
          ["Vercel", "Runs the website and the Portal. Every code change is built and published automatically in about two minutes.", "GitHub, Supabase, GoHighLevel"],
          ["Supabase", "Database, file storage and Portal sign-in: listings, spaces, photos, brochures, brokers, news, a copy of every enquiry and the activity log.", "The website and Portal only"],
          ["GoHighLevel", "Contacts with tags and fields, three pipelines, seven workflows, email templates, sending domain, phone number and AI chat.", "Receives each lead within seconds"],
          ["Cloudflare", "Domain records for the website, the Portal and the email sending domain.", "Points names at Vercel and the mail servers"],
        ],
      },

      { type: "h", kicker: "04 · website", title: "the website", intro: "A custom Next.js site in FCRE's charcoal and red. The home page opens on the firm's own drone film of Salem, with live listings underneath." },
      { type: "img", img: { src: C + "fcre-services-news.webp", caption: "Left: Services hub — six services, each with its own page and video. Right: News — 43 posts moved from the old site and newsletter archive.", w: 1834, h: 477 } },
      { type: "img", img: { src: C + "fcre-explore-valuation.webp", caption: "Left: Explore the Area — one click to listings in each market. Right: What's My Property Worth — feeds the valuation pipeline.", w: 2201, h: 600 } },
      { type: "list", items: [
        "Pages: Home, About Us, Services hub and six service pages, Properties, a page per listing, What's My Property Worth, Resources, News, FCRE Home, Contact Us, Privacy, Terms and Accessibility.",
        "Service videos: wide files on desktop and vertical files on phones, chosen automatically.",
        "Always current: changes saved in the Portal appear on the public site within a minute or two, without a rebuild.",
      ] },

      { type: "h", kicker: "05 · listing engine", title: "the commercial listing engine", intro: "Listings are stored in FCRE's own database and rendered by the site itself — no third-party listing embed for commercial property." },
      { type: "img", img: { src: C + "fcre-properties.webp", caption: "Properties — keyword search, six filters, sorting and a map view over all published listings.", w: 1458, h: 812 } },
      { type: "gallery", cols: 2, items: [
        { src: C + "fcre-listing.webp", caption: "A listing page — status, term and type badges, price and gallery.", w: 1512, h: 795 },
        { src: C + "fcre-listing-details.webp", caption: "Further down — specs, overview, map, brochure, broker card and enquiry form.", w: 1512, h: 795 },
      ] },
      {
        type: "table",
        head: ["Feature", "Detail"],
        rows: [
          ["Search and filters", "Keyword, term, property type, price, size, cap rate and broker, with sorting and a map."],
          ["Landing pages", "One per property type, plus For Sale and For Lease, each with its own title and description."],
          ["Statuses", "Draft, Available, Under Contract, Sold, Leased and Archived. An archived listing's old link shows a 'no longer available' page or forwards where the team chooses."],
          ["Multi-suite buildings", "Several spaces per listing, an 'Available spaces' list and an 'Ask about this space' button."],
          ["Lead routing", "The enquiry form on each listing goes to that listing's broker or brokers."],
        ],
      },
      { type: "p", text: "On a phone: layouts were checked down to 320 px in English, Spanish, Russian and Ukrainian, because translated words run longer and had pushed one section wider than the screen before it was fixed." },
      { type: "img", img: { src: C + "fcre-mobile.webp", caption: "Home, Properties and a listing page at 390 px wide.", w: 1309, h: 810 } },

      { type: "h", kicker: "06 · portal", title: "the FCRE portal", intro: "A private admin area on its own address, also opened from a menu link inside GoHighLevel. Staff sign in with their work email, by an emailed link or a password they set themselves." },
      { type: "list", title: "What the team can do", items: [
        "Dashboard with listing counts, the latest enquiries and a needs-attention list",
        "Listings, with edit, archive and publish",
        "A five-step New listing form",
        "Spaces editor for multi-suite buildings",
        "News posts",
        "Enquiries, with a Sent / Not sent mark for the CRM",
        "Activity log of who changed what",
        "Team and Profile, with Admin and Manager roles",
      ] },
      { type: "steps", title: "The five-step listing form", note: "Publishing updates the listing page, the search, the map, the sitemap and the lead routing in one action.", items: [
        { title: "The basics", desc: "Name, term, type and overview text." },
        { title: "Location", desc: "Address and the map position." },
        { title: "The numbers", desc: "Price, size, cap rate and other specs." },
        { title: "Media", desc: "Photos, cover photo, floor plans, brochure." },
        { title: "Broker and publish", desc: "Brokers set the lead routing; then publish." },
      ] },

      { type: "h", kicker: "07 · database", title: "the database", intro: "Postgres on Supabase, with row-level security, file storage in five buckets and Supabase Auth for Portal sign-in. The diagram is drawn from the live schema." },
      { type: "img", img: { src: C + "fcre-database.webp", caption: "Core tables and how they reference each other. Buckets: listing-images, listing-brochures, broker-photos, team-photos, site-assets.", w: 1540, h: 724, light: true } },
      { type: "list", items: [
        "listing_enquiries keeps a copy of every submission with a flag showing whether it reached the CRM, so nothing depends on a single outside service.",
        "listing_audit records each change to a listing with who made it.",
        "listing_redirects lets the team forward a retired listing's address instead of leaving a dead link.",
      ] },

      { type: "h", kicker: "08 · crm", title: "the GoHighLevel CRM", intro: "Each lead appears twice: as a contact (the person) and as an opportunity (a card on a pipeline). The website fills everything in, so the broker opens a complete record." },
      {
        type: "table",
        title: "Three pipelines",
        head: ["Pipeline", "Stages"],
        rows: [
          ["Commercial Enquiries", "New Lead → Contacted → Qualified → Showing / Tour → Negotiating → Under Contract → Closed Won / Closed Lost"],
          ["Broker Opinion of Value", "BOV Requested → Broker Assigned → Analysis In Progress → BOV Delivered → Listing Won / No Further Action"],
          ["Residential (FCRE Home)", "New Lead → Contacted → Active Search → Under Contract → Closed"],
        ],
      },
      {
        type: "table",
        title: "What the website writes to each contact (19 custom fields)",
        head: ["Group", "Custom fields"],
        rows: [
          ["About the enquiry", "Listing Name, Listing URL, Listing Slug, Latest Enquiry Message, Property Type, Service Interest, Property Address, Timeframe to Sell"],
          ["About the broker", "Listing Brokers, Listing Broker Emails, Listing Broker Phones, Listing Broker Team, Send To Broker"],
          ["Where they came from", "Lead Source Page, First Landing Page, UTM Source, UTM Medium, UTM Campaign, GA Client ID"],
        ],
      },
      {
        type: "table",
        title: "Tags",
        head: ["Tag family", "Meaning", "Examples"],
        rows: [
          ["src-", "Which form the lead came from", "src-listing, src-contact, src-bov, src-service, src-residential, src-newsletter"],
          ["type-", "Property type asked about", "type-office, type-retail, type-industrial"],
          ["svc-", "Service asked about", "svc-landlord-rep, svc-site-selection"],
          ["broker-", "Every lead a broker has received", "one tag per broker"],
          ["Markers", "Set by the workflows", "auto-reply-sent, newsletter-welcomed"],
        ],
      },
      { type: "list", title: "Rules that keep the CRM clean", items: [
        "No double emails — a confirmation is sent once per contact per form type.",
        "One card per listing — a repeat enquiry about the same listing becomes a note on the open opportunity, not a duplicate.",
        "If the same person asks about another broker's listing, the contact moves to that broker and a second opportunity opens.",
      ] },

      { type: "h", kicker: "09 · automation", title: "workflows", intro: "Seven published workflows. Six start when the website adds a source tag to the contact. The seventh, the broker alert, is started by the website directly so brokers hear about every enquiry, repeat ones included." },
      {
        type: "table",
        head: ["#", "Workflow", "Starts when", "What it does"],
        rows: [
          ["01", "Listing enquiry", "Someone enquires on a listing page", "Sets the office as owner only if no broker is set. Alerts the owner. Emails the visitor template 01. Marks the contact auto-reply-sent."],
          ["02", "Contact form", "Someone sends the Contact Us form", "Same steps, with template 02."],
          ["03", "Property valuation request", "Someone asks what their property is worth", "Assigns the office. Alerts the owner. Creates a task 'Prepare opinion of value'. Emails template 03."],
          ["04", "Service enquiry", "Someone enquires on a service page", "Assigns the office. Alerts the owner. Emails template 04."],
          ["05", "Residential lead", "Someone enquires through FCRE Home", "Assigns the office. Alerts the owner. Emails template 05."],
          ["06", "Newsletter signup", "Someone joins the newsletter", "Emails template 06. Marks the contact newsletter-welcomed."],
          ["07", "Broker notification", "Every listing enquiry, and contact forms where a broker was chosen", "Emails template 07 to the listing's broker or brokers and texts them as well."],
        ],
      },
      { type: "steps", title: "Workflows 01 and 07 working together on one listing enquiry", items: [
        { title: "Tag added", desc: "src-listing arrives with the contact." },
        { title: "Owner check", desc: "Office only if no broker is assigned." },
        { title: "Owner alerted", desc: "Internal notification to the assigned user." },
        { title: "Visitor emailed", desc: "Template 01, once per form type." },
        { title: "Brokers alerted", desc: "Template 07 by email, plus a text message." },
      ] },
      {
        type: "table",
        title: "Lead routing",
        head: ["Kind of lead", "Owner in the CRM", "Who is alerted"],
        rows: [
          ["Enquiry on a listing with one broker", "That broker", "That broker"],
          ["Enquiry on a listing with two or more brokers", "The first listed broker", "Every broker on the listing"],
          ["Contact form with a broker chosen", "That broker", "That broker"],
          ["General office contact, valuation, service or residential enquiry", "The office", "The office"],
        ],
      },
      { type: "callout", text: "Routing follows the brokers set on each listing in the Portal. Changing them there changes who gets the leads, with no CRM edit." },

      { type: "h", kicker: "10 · email and phone", title: "email templates, sending domain and phone", intro: "Seven HTML templates — five visitor confirmations, a newsletter welcome and the broker notification — share one design: a dark header with the logo and office phone, a red accent line, a details table and a red button." },
      { type: "img", img: { src: C + "fcre-email-templates.webp", caption: "Three of the seven templates with GoHighLevel merge fields: listing enquiry confirmation, newsletter welcome and broker notification.", w: 1600, h: 620 } },
      {
        type: "table",
        head: ["Item", "Detail"],
        rows: [
          ["Sending domain", "A dedicated subdomain in GoHighLevel with its records in Cloudflare, so automated email comes from the firm's own name. Staff Google mailboxes untouched."],
          ["Phone number", "A local Oregon number bought inside GoHighLevel for calls, SMS and MMS."],
          ["Texting approval", "A2P 10DLC brand and campaign approved, and SHAKEN/STIR caller ID approved."],
        ],
      },

      { type: "h", kicker: "11 · beyond the brief", title: "beyond the original brief", intro: "Three features were requested after the client walkthrough and built on November 23, 2026, followed by a round of revisions." },
      {
        type: "table",
        head: ["Added", "What was delivered"],
        rows: [
          ["AI chat assistant", "A GoHighLevel Conversation AI agent with its own knowledge base of FCRE facts and a branded chat widget, kept off the residential listings page."],
          ["Four languages", "A language button for Spanish, Russian and Ukrainian alongside English, with hand-written menu labels. Residential MLS pages stay in English."],
          ["Multi-suite buildings", "Spaces per listing, a Portal editor for them and a per-space enquiry button."],
          ["Revisions", "Branded emails, the sending domain, broker-owned leads, broker logins in the CRM, the drone hero and phone layout fixes for translated pages."],
        ],
      },

      { type: "h", kicker: "12 · migration and seo", title: "migration and search readiness", intro: "The previous site had rankings worth keeping. The new one was built so the switch to the main domain changes as little as possible for search engines." },
      {
        type: "table",
        head: ["Item", "Result"],
        rows: [
          ["Listings moved", "61 listings published in the new database, with 538 photos."],
          ["Old listing addresses", "61 of 64 keep the exact same address. One that no longer exists forwards to Properties; two are held as drafts for the client."],
          ["Old articles and categories", "All seven WordPress articles and the old category pages forward to their new pages."],
          ["News archive", "43 posts, including earlier newsletter issues, imported once. News is now written in the Portal."],
          ["On-page and structured data", "Titles, descriptions and canonicals on every page, a branded share image, and structured data for the business, each property and each article."],
          ["Sitemap", "Built from the database so it updates itself: 134 pages and 61 listing photos at handover."],
          ["One setting for launch", "Changing the site's official address switches indexing on and forwards preview and hosting addresses to the main domain."],
        ],
      },
      { type: "list", title: "Speed", items: [
        "The 4K drone film was re-encoded from 273 MB to 8.5 MB for desktop and about 5 MB for phones.",
        "The hero video is painted onto a canvas after the page loads, so the browser doesn't wait for it as main content. Slow or data-saving connections get photos instead.",
      ] },

      { type: "h", kicker: "13 · testing", title: "testing and status at handover", intro: "The lead path was tested end to end on December 2, 2026 with a test listing and a test contact, so no broker or real visitor was involved." },
      {
        type: "table",
        head: ["Check", "Result"],
        rows: [
          ["Enquiry saved in the database", "Saved, marked as sent to the CRM with no error"],
          ["Contact in GoHighLevel", "Created with source, property type and broker tags and the custom fields filled"],
          ["Owner", "Contact and opportunity both assigned to the listing's broker"],
          ["Opportunity", "Opened in Commercial Enquiries at New Lead"],
          ["Emails", "Three arrived in the inbox, not spam: visitor confirmation, broker notification and the assigned-user alert"],
          ["Workflows, redirects, sitemap", "All seven workflows published with templates attached; redirects, sitemap and structured data verified"],
          ["Phone layouts in four languages", "Fourteen page types checked at 360 px; home, menu and key pages at 320 px"],
        ],
      },

      { type: "h", kicker: "14 · stack and role", title: "stack and what i did" },
      {
        type: "table",
        head: ["Layer", "Technology", "Used for"],
        rows: [
          ["Front end", "Next.js 15 App Router, TypeScript, Tailwind CSS", "Public site and Portal, server rendering, background page refresh"],
          ["Data", "Supabase: Postgres, Storage, Auth", "Listings, media, news, enquiries, Portal users, activity log"],
          ["Hosting", "Vercel, GitHub", "Automatic build and deploy on every push"],
          ["CRM", "GoHighLevel", "Contacts, pipelines, workflows, email, phone, A2P, Conversation AI"],
          ["Domain", "Cloudflare", "Records for the site, the Portal and the email sending domain"],
          ["Other", "Google Maps, Google Translate", "Listing maps and the language switch"],
        ],
      },
      { type: "list", items: [
        "Built the website, listing engine and Portal from the scope of work and the client's content document.",
        "Designed the database, moved 61 listings and 43 posts across and mapped every old address.",
        "Set up the CRM: pipelines, fields, tags, seven workflows, seven email templates, the sending domain, the phone number and A2P registration.",
        "Wrote the lead integration between the website and GoHighLevel, including broker ownership and alerts.",
        "Tested the lead path end to end and wrote the handover and operations documents for the team.",
      ] },
    ],
  },

  "vesta-lending": {
    links: [
      { label: "Banker portal login", url: "https://portal.vestalending.com", note: "bankers only" },
      { label: "Quick Pricer", url: "https://portal.vestalending.com", note: "inside the portal" },
    ],
    showcase: [
      { src: C + "vesta-portal-login.webp", caption: "Banker portal login — portal.vestalending.com", w: 1512, h: 795 },
      { src: "/dash-vesta-pricer.webp", caption: "Quick Pricer — live Mortech pricing inside the banker portal", w: 1600, h: 892 },
    ],
    meta: [
      { label: "Client", value: "Vesta Lending, US mortgage lender (NMLS #1748450)" },
      { label: "My role", value: "Solution design, GHL CRM build, n8n automation, Mortech integration, banker portal" },
      { label: "Timeline", value: "October – December 2026" },
    ],
    stats: [
      { v: "5", l: "lead sources quoted automatically" },
      { v: "8", l: "n8n workflows in production" },
      { v: "6", l: "GoHighLevel workflows" },
      { v: "0", l: "failed production runs at hand-over" },
    ],
    sections: [
      { type: "callout", text: "Every new lead gets a real, live-priced quote within minutes. Bankers price any scenario on demand, and past clients and prospects are watched every week for a better rate." },
      { type: "h", kicker: "overview", title: "overview", intro: "Vesta Lending captures mortgage leads from five funnels. Before this project a banker had to price every lead by hand, so quotes went out late or not at all, and closed clients were never told when rates dropped. I built one connected system on GoHighLevel, n8n and the Mortech pricing API: a new lead is priced on live rates automatically and receives a branded quote link by SMS and email. Bankers get a pricer and a portal for their daily calls. Two weekly watchers flag funded loans that could refinance and prospects whose 'dream rate' has arrived." },
      {
        type: "cards",
        items: [
          { title: "The problem", items: [
            "Leads from V1, V2, V3, V4 (HELOC) and the website survey waited for a banker to price them manually.",
            "Each funnel stored its answers in different fields, so one set of rules could not read them all.",
            "No way to price a walk-in or phone scenario quickly from inside the CRM.",
            "No follow-up when rates moved: funded clients and interested prospects were simply forgotten.",
          ] },
          { title: "What I delivered", items: [
            "Auto-quote engine: live Mortech pricing for every new lead, with clear rules for when a human must step in.",
            "Private, branded quote page plus SMS/email delivery and a 14-day re-quote drip.",
            "Quick Pricer for bankers, embedded in the banker portal.",
            "Funded Rate Watch and DreamRate prospect alerts, every Monday at 9 AM.",
            "Full GHL CRM setup: pipelines, custom fields, tags, workflows, tasks and notifications.",
            "Self-hosted infrastructure on DigitalOcean, plus a hand-over guide for the client.",
          ] },
        ],
      },

      { type: "h", kicker: "architecture", title: "how the system works", intro: "Three lanes run on the same foundation: GoHighLevel holds the CRM data and sends messages, n8n holds the logic, and Mortech supplies live pricing." },
      { type: "img", img: { src: C + "vesta-system-diagram.webp", caption: "New lead → auto quote, banker tools, and the weekly watchers — colour-coded by GoHighLevel, n8n, Mortech and the portal.", w: 1562, h: 1012, light: true } },
      { type: "steps", title: "Step by step", items: [
        { title: "Lead arrives", desc: "A new opportunity in any of the 5 pipelines starts GHL workflow 0, which waits 2 minutes and calls the n8n intake webhook with a shared secret." },
        { title: "Check and map", desc: "n8n detects the source from the pipeline, maps that funnel's fields into one scenario and checks data, licensed state (10 states) and loan type." },
        { title: "Price", desc: "A JWT-signed request goes to Mortech. The engine picks the par rate, or the closest buydown up to 3 points." },
        { title: "Deliver", desc: "Rate, APR, points and payment are written to the opportunity, a private quote link is created, and workflow 1 sends it by SMS and email." },
        { title: "Follow up", desc: "The quote page tells the banker when it's opened. Fresh re-quotes go out on Day 3, 7 and 14, and stop as soon as the lead replies or is worked." },
        { title: "Safety net", desc: "Missing data, an unlicensed state, HELOC requests or no rate within 3 points tag the lead and email the banker to quote it manually. No lead is lost." },
      ] },

      { type: "h", kicker: "rules", title: "pricing rules" },
      {
        type: "cards",
        items: [
          { title: "Auto quote", items: [
            "Par rate first; otherwise the nearest buydown, capped at 3 points.",
            "Licensed states only: AL, CO, FL, MI, MN, OH, SC, TX, VA, WA.",
            "HELOC leads are never priced as a different product: they go to a banker until HELOC products are live on Mortech.",
            "State filled from ZIP when missing; cash-out amount read from the funnel when the form saved only 'Refinance'.",
            "Every change was verified by replaying all stored runs through the new code.",
          ] },
          { title: "Weekly watchers", items: [
            "Funded Rate Watch: loans 140+ days after closing; alert when today's rate is 0.5% below the note rate (NonQM priced on the conventional pricer, 1% threshold).",
            "DreamRate: a banker enrols a prospect with current and dream rate and loan details; when today's rate is at or below the dream rate the prospect moves to the Hot Sheet.",
            "One alert per enrolment — re-enrol to watch again.",
            "Product tables by loan type (Conventional, FHA, VA) and term (10–30 years), shared with the Pricer.",
          ] },
        ],
      },
      { type: "callout", text: "Alerts go to the lead's banker with Vesta's owner CC'd, and create a call task ('Call X – rate alert' or 'Call X – dream rate hit') that also shows in the banker portal." },

      { type: "h", kicker: "crm", title: "the GoHighLevel CRM" },
      {
        type: "table",
        head: ["Part", "Setup"],
        rows: [
          ["Pipelines", "Purchase/Refi Funnel V1, MRC Refi Table V2, Refi Funnel V3, HELOC Funnel V4, Website, DreamRate (Watching → Dream Rate Hit – Call → Contacted → Application Started → Closed / Not Interested), Funded Loans."],
          ["Custom fields", "Separate opportunity field folders per funnel (V1–V4), an Auto Quote folder (status, source, date, product, rate, APR, points, loan amount, payment, fees, investor, reference ID, error, sent by, dream rate), plus contact fields for the latest quote link, rate, payment and the alert summary."],
          ["Workflows", "0 New Lead Intake + Drip · 1 Send Quote Link · 2 Quote Viewed – notify LO · 3 Rate Alerts to LO + owner · 4 Stop Drip when lead is worked · 5 Manual Quote Needed."],
          ["Messaging", "Branded SMS and email with NMLS footer, STOP language, 8 AM – 8 PM sending window, stop on response."],
        ],
      },
      { type: "tags", title: "Tags", items: ["quote-ready", "quote-viewed", "quote-heloc-manual", "quote-missing-data", "quote-skipped-state", "auto-quote-failed", "rate-drop-alert", "dream-rate-hit", "dreamrate-enrolled"] },

      { type: "h", kicker: "n8n", title: "n8n automation", intro: "All business logic runs in a self-hosted n8n instance. Each workflow has a manual 'Run now' trigger for testing, a dry-run switch, and writes its results back to GHL." },
      {
        type: "table",
        head: ["Workflow", "Job"],
        rows: [
          ["01 Intake (Mortech)", "Webhook → verify secret → read opportunity and contact → normalise per source → price → select rate → write quote → tag."],
          ["03 Funded Rate Watch", "Weekly: price funded loans, compare with note rate, write today's rate, alert."],
          ["05 DreamRate Watch", "Weekly: price every prospect on Watching, compare with dream rate, move hits to the Hot Sheet, alert."],
          ["06 Quote Page", "Serves the private quote page and records views."],
          ["07 Dashboard", "Internal dashboard: leads, quotes, opens, stages, manual-quote list."],
          ["08 DreamRate Sign-up", "Public form for borrowers to set their own dream rate."],
          ["09 Pricer API", "Verifies the GHL user, prices any scenario, returns the full ladder, can send a quote to a contact."],
        ],
      },
      { type: "img", img: { src: C + "vesta-n8n-overview.webp", caption: "n8n: the production workflows — 168 production runs, 0 failures at the time of capture.", w: 1512, h: 795 } },
      { type: "img", img: { src: C + "vesta-workflows.webp", caption: "The four core n8n workflows: 01 Intake, 03 Funded Rate Watch, 05 DreamRate Watch and 09 Pricer API.", w: 1476, h: 2004 } },

      { type: "h", kicker: "portal", title: "banker portal and pricer", intro: "The banker portal is built in GoHighLevel AI Studio and reads live CRM data. I added the Pricer, the funded-loan alerts page and the DreamRate section with enrolment, Hot Sheet, Watching, Working and Done tabs." },
      { type: "list", items: [
        "Email-code sign-in for bankers and the owner; each banker sees their own leads.",
        "Pricer embedded in the portal: only verified GHL users can price; Mortech keys stay on the server.",
        "Statuses for prospects: Contacted, Closed, Dismiss and Re-enrol with a new dream rate.",
      ] },

      { type: "h", kicker: "infrastructure", title: "infrastructure and security" },
      {
        type: "table",
        head: ["Tool", "Used for"],
        rows: [
          ["GoHighLevel", "CRM: pipelines, custom fields, workflows, SMS/email, tasks, AI Studio portal."],
          ["n8n (self-hosted)", "All automation logic, webhooks, schedules, quote page, Pricer API, dashboard."],
          ["Mortech API", "Live mortgage pricing, JWT-signed requests."],
          ["DigitalOcean", "Ubuntu server running n8n, Postgres, Caddy and Gotenberg in Docker."],
          ["Postgres", "n8n database: workflows and run history."],
          ["Caddy", "Automatic HTTPS and routing for the quotes domain; content-security rules that allow framing only from Vesta's own domains."],
          ["GHL AI Studio", "Banker portal (TanStack Start app with server functions calling the GHL API)."],
        ],
      },
      { type: "list", items: [
        "Webhooks are protected by a shared secret; the Pricer checks that the caller is an active GHL user.",
        "Mortech keys and the GHL token live only on the server; no secrets in code or the browser.",
        "Dry-run and test modes for every watcher; changes replay-tested before going live.",
        "Temporary admin tools used during testing were removed at hand-over.",
      ] },

      { type: "h", kicker: "testing", title: "testing and hand-over" },
      { type: "list", items: [
        "Live acceptance quotes from every source (for example V1 8.000%, V2 8.125%, V3 8.375%, Website 7.99%).",
        "DreamRate tested end to end from the portal: enrolment, weekly pricing, Hot Sheet move, alert email and call task.",
        "Funded Rate Watch checked against real funded loans and the client's rules (weekly, 140 days, 0.5% / 1% NonQM).",
        "A system overview and hand-over guide for the client explaining every flow, rule and switch.",
      ] },
    ],
  },
};
