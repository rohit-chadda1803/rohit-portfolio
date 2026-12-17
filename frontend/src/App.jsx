import { useEffect, useState } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import fallback from "./data/content.json";
import { fetchContent } from "./api";
import { ContentCtx } from "./ctx";
import Nav from "./components/Nav";
import Home from "./pages/Home";
import CaseStudy from "./pages/CaseStudy";

export default function App() {
  const [content, setContent] = useState(fallback);
  const [theme, setTheme] = useState(() => document.documentElement.getAttribute("data-theme") || "dark");
  const { pathname, hash } = useLocation();

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try { localStorage.setItem("theme", theme); } catch (e) { /* storage unavailable */ }
  }, [theme]);

  // Try the Django API; if it is asleep or missing, keep the bundled content.
  useEffect(() => {
    fetchContent()
      .then((d) => setContent({
        projects: d.projects?.length ? d.projects : fallback.projects,
        skills: d.skills?.length ? d.skills : fallback.skills,
        achievements: d.achievements?.length ? d.achievements : fallback.achievements,
      }))
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (hash) setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView(), 0);
    else window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <ContentCtx.Provider value={content}>
      <Nav theme={theme} toggle={() => setTheme(theme === "dark" ? "light" : "dark")} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects/:slug" element={<CaseStudy />} />
        <Route path="*" element={<CaseStudy notFound />} />
      </Routes>
      <footer><div className="w">© {new Date().getFullYear()} Rohit Chadda with ❤️</div></footer>
    </ContentCtx.Provider>
  );
}
