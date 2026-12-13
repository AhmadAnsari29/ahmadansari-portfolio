import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

// Helmet writes per-page tags; drop the static fallbacks meant for non-JS crawlers
document.querySelectorAll("[data-static]").forEach((el) => el.remove());

createRoot(document.getElementById("root")!).render(<App />);
