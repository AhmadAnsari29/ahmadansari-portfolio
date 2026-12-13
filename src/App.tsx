import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import Index from "./pages/Index";

// Secondary pages load on demand so the home page ships less JavaScript
const Funnels = lazy(() => import("./pages/Funnels"));
const A2PVerification = lazy(() => import("./pages/A2PVerification"));
const AIAgents = lazy(() => import("./pages/AIAgents"));
const Portfolio = lazy(() => import("./pages/Portfolio"));
const Dashboards = lazy(() => import("./pages/Dashboards"));
const CaseStudy = lazy(() => import("./pages/CaseStudy"));
const NotFound = lazy(() => import("./pages/NotFound"));

const App = () => (
  <HelmetProvider>
    <BrowserRouter>
      <Suspense fallback={<div className="min-h-screen bg-black" />}>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/funnels" element={<Funnels />} />
          <Route path="/a2p-verification" element={<A2PVerification />} />
          <Route path="/dashboards" element={<Dashboards />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/ai-agents" element={<AIAgents />} />
          <Route path="/case-studies/:slug" element={<CaseStudy />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  </HelmetProvider>
);

export default App;
