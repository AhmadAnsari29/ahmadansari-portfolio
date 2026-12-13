<div align="center">

# ahmadansari.tech

**Portfolio of Ahmad Ansari — GoHighLevel Expert & GHL Developer**

[![Live site](https://img.shields.io/badge/Live-ahmadansari.tech-00e5c8?style=for-the-badge&logo=vercel&logoColor=black)](https://ahmadansari.tech)
![React](https://img.shields.io/badge/React_18-20232a?style=for-the-badge&logo=react&logoColor=61dafb)
![TypeScript](https://img.shields.io/badge/TypeScript-3178c6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646cff?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind-0b1120?style=for-the-badge&logo=tailwindcss&logoColor=38bdf8)

</div>

## What's inside

- **Home** — hero, skills, 3D tech-stack keycap wall, experience, client logos, featured builds, 89+ websites grouped by industry in a scrolling showcase, case studies, project deck, FAQ and contact.
- **/portfolio** — client portals, CRM builds and the full websites list with an industry filter.
- **/ai-agents** — AI voice agents and live demos.
- **/case-studies/:slug** — long-form case studies (FCRE, Vesta Lending, Genius AI System).
- **/funnels, /a2p-verification, /dashboards** — funnel inventory, approved A2P 10DLC registrations and custom GHL dashboards.

## Built for speed

- Home page JavaScript only; every other route is one lazy-loaded chunk.
- Images served as WebP; looping animations pause when their section is off screen.
- Non-blocking Google Fonts, preloaded hero image.
- SEO: per-page titles/descriptions/canonicals with `react-helmet-async`, JSON-LD (Person, ProfessionalService, WebSite, FAQPage), `sitemap.xml`, `robots.txt`, crawler-readable fallback content.

## Run locally

```bash
npm install
npm run dev      # http://localhost:8080
npm run build    # production build in dist/
```

## Structure

```
src/
  pages/        Index, Portfolio, AIAgents, CaseStudy, Funnels, A2PVerification, Dashboards
  components/   StackSection, ProjectDeck, WebsitesShowcase, WebsitesGrid, CaseStudyBlocks, SEOHead
  data/         websites, portfolio, caseStudies, caseStudyDetails, stack, faq
public/         case-study and dashboard screenshots, sitemap.xml, robots.txt
```

Deployed on **Vercel**. Domain: [ahmadansari.tech](https://ahmadansari.tech)

---

Need a GoHighLevel build? → [ahmadansari.tech](https://ahmadansari.tech) · [WhatsApp](https://wa.me/923159719629)
