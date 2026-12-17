import { useContext, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ContentCtx } from "../ctx";
import Shot from "../components/Shot";
import { Links } from "../components/Sections";

export default function CaseStudy({ notFound }) {
  const { slug } = useParams();
  const { projects } = useContext(ContentCtx);
  const i = projects.findIndex((p) => p.slug === slug);
  const p = projects[i];

  useEffect(() => {
    document.title = p && !notFound ? `${p.title} | Rohit Chadda` : "Rohit Chadda | Backend & Full-Stack Engineer";
  }, [p, notFound]);

  if (!p || notFound) {
    return (
      <main className="w cs">
        <Link to="/#work" className="back">‹ All projects</Link>
        <h1>Page not found</h1>
        <p>That page doesn’t exist. Head back to the <Link to="/" style={{ color: "var(--ac)" }}>home page</Link>.</p>
      </main>
    );
  }
  const d = p.detail || {};
  const next = projects[(i + 1) % projects.length];
  return (
    <main className="w cs">
      <Link to="/#work" className="back">‹ All projects</Link>
      <div style={{ marginTop: 14 }}><span className="tg">{p.tag}</span></div>
      <h1>{p.title}</h1>
      <p className="lead2">{d.overview || p.summary}</p>
      <Links p={p} />
      <Shot src={p.cover} hint={`Add a ${p.title} cover image\npublic${p.cover}`} extra="cover" />

      {d.role && <section><h2>My role</h2><p>{d.role}</p></section>}
      {d.architecture?.length > 0 && (
        <section>
          <h2>How it works</h2>
          <ol className="steps">{d.architecture.map((s) => <li key={s.title}><b>{s.title}</b><span>{s.desc}</span></li>)}</ol>
        </section>
      )}
      {p.bullets?.length > 0 && <section><h2>What I built</h2><ul className="k">{p.bullets.map((b) => <li key={b}>{b}</li>)}</ul></section>}
      {(d.stack || p.tech)?.length > 0 && (
        <section><h2>Stack</h2><div className="chips">{(d.stack || p.tech).map((t) => <span className="chip" key={t}>{t}</span>)}</div></section>
      )}
      {d.gallery?.length > 0 && (
        <section><h2>Screens</h2><div className="gal">{d.gallery.map((g) => <Shot key={g.src} src={g.src} hint={g.hint} />)}</div></section>
      )}
      <div className="nx">
        <Link to="/#work" className="b">All projects</Link>
        {next && next.slug !== p.slug && <Link to={`/projects/${next.slug}`} className="b p">{`Next: ${next.title}`}</Link>}
      </div>
    </main>
  );
}
