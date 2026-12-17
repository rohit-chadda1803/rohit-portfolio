import { useEffect, useState } from "react";
import { profile } from "../data/profile";
import { countResume } from "../api";

const CAPS = [
  ["Frontend", "React · Next.js"], ["Backend APIs", "tRPC · Django"], ["System design", "scale · caching"],
  ["Queues and jobs", "async · retries"], ["Tests", "quality gates"], ["Containers", "cloud deploy"],
];

function Graph() {
  return (
    <div className="gf" role="img" aria-label="You bring the idea, Rohit connects the tech around it: frontend, backend APIs, system design, queues and jobs, tests, containers and cloud deploy">
      <svg viewBox="0 0 520 330" aria-hidden="true">
        <g>
          <path className="ed" d="M118 86 C138 86 130 165 150 165" />
          {CAPS.map((c, i) => {
            const cy = 8 + i * 54 + 22;
            return <path key={c[0]} className="ed" d={`M260 165 C300 165 285 ${cy} 320 ${cy}`} />;
          })}
        </g>
        <g className="nd">
          <rect x="0" y="60" width="118" height="52" rx="12" />
          <text x="14" y="83">Your idea</text><text className="s" x="14" y="99">product or role</text>
          <rect className="hub" x="150" y="135" width="110" height="60" rx="14" />
          <text x="166" y="162" style={{ fontWeight: 600 }}>Rohit</text><text className="s" x="166" y="180">tech partner</text>
          {CAPS.map(([t, u], i) => {
            const y = 8 + i * 54;
            return (
              <g key={t}>
                <rect x="320" y={y} width="190" height="44" rx="12" />
                <text x="334" y={y + 19}>{t}</text><text className="s" x="334" y={y + 35}>{u}</text>
                <circle className="ok" cx="496" cy={y + 12} r="3.5" />
              </g>
            );
          })}
        </g>
      </svg>
      <p className="cap">You bring the idea. I connect the right tech around it.</p>
    </div>
  );
}

// Put your photo at public/avatar.jpg and it replaces this illustration automatically.
function AvatarArt({ failed, onFail }) {
  if (!failed) return <img src="/avatar.jpg" alt="Rohit Chadda" onError={onFail} />;
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="32" r="32" fill="var(--sf2)" />
      <path d="M10 64c2-16 12-22 22-22s20 6 22 22z" fill="var(--ac)" />
      <circle cx="32" cy="27" r="11" fill="var(--t2)" />
      <path d="M19 26a13 13 0 0 1 26 0" fill="none" stroke="var(--tx)" strokeWidth="3" strokeLinecap="round" />
      <rect x="15" y="24" width="6" height="10" rx="3" fill="var(--tx)" />
      <rect x="43" y="24" width="6" height="10" rx="3" fill="var(--tx)" />
    </svg>
  );
}

export default function Hero() {
  const [failed, setFailed] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const k = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", k);
    return () => document.removeEventListener("keydown", k);
  }, [open]);

  return (
    <div className="hero">
      <div className="id">
        <button className="av" type="button" aria-label="Enlarge avatar" onClick={() => setOpen(true)}>
          <AvatarArt failed={failed} onFail={() => setFailed(true)} />
        </button>
        <div className="pill"><span className="dot"></span>{profile.badge}</div>
      </div>
      <h1>Rohit<br />Chadda<span>.</span></h1>
      <div className="hg">
        <div>
          <p className="lead">{profile.lead}</p>
          <div className="btns">
            <a className="b p" href="#work">See my work</a>
            <a className="b" href={profile.resume} download onClick={countResume}>Download resume</a>
            <a className="b" href={`mailto:${profile.email}?subject=Hiring%20or%20idea%20for%20Rohit`}>Hire me or share an idea</a>
          </div>
          <p className="loc">{profile.location}</p>
        </div>
        <Graph />
      </div>
      {open && (
        <div className="zv on" role="dialog" aria-label="Enlarged avatar" onClick={() => setOpen(false)}>
          <div className="zi"><AvatarArt failed={failed} onFail={() => setFailed(true)} /></div>
        </div>
      )}
    </div>
  );
}
