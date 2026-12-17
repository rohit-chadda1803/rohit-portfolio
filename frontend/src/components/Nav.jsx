import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

const ITEMS = [["top", "Home"], ["work", "Work"], ["stack", "Stack"], ["hire", "Hire me"], ["contact", "Contact"]];

export default function Nav({ theme, toggle }) {
  const { pathname } = useLocation();
  const [on, setOn] = useState("top");

  useEffect(() => {
    if (pathname !== "/" || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (en) => en.forEach((e) => e.isIntersecting && setOn(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    ITEMS.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [pathname]);

  return (
    <nav aria-label="Sections">
      {ITEMS.map(([id, label]) => (
        <Link key={id} to={`/#${id}`} className={pathname === "/" && on === id ? "on" : ""}>{label}</Link>
      ))}
      <button className="tgl" onClick={toggle} aria-label="Switch between dark and light mode">
        {theme === "dark" ? "Light" : "Dark"}
      </button>
    </nav>
  );
}
