import { useState } from "react";
import { Link } from "react-router-dom";
import { profile, principles, services } from "../data/profile";
import { API, FORM_URL, sendContact } from "../api";
import Shot from "./Shot";

export function Highlights({ items }) {
  return (
    <div className="hl" style={{ "--n": items.length }} aria-label="Highlights">
      {items.map((a) => <div key={a.label}><b>{a.value}</b><span>{a.label}</span></div>)}
    </div>
  );
}

export function Links({ p }) {
  return (
    <div className="links">
      <Link to={`/projects/${p.slug}`}>Case study</Link>
      {p.live_url ? <a href={p.live_url} target="_blank" rel="noopener">Live demo</a> : <a href="/#contact">Ask for a demo video</a>}
      {p.repo_url && <a href={p.repo_url} target="_blank" rel="noopener">Source code</a>}
    </div>
  );
}

function Card({ p, feat }) {
  const chips = <div className="chips">{p.tech.map((t) => <span className="chip" key={t}>{t}</span>)}</div>;
  if (feat) {
    return (
      <article className="t feat">
        <Shot src={p.cover} hint={`Add a ${p.title} screenshot here\npublic${p.cover}`} />
        <div className="in">
          <span className="tg">{p.tag}</span>
          <h3>{p.title}</h3>
          <p>{p.summary}</p>
          <ul className="k">{p.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
          {chips}<Links p={p} />
        </div>
      </article>
    );
  }
  return (
    <article className="t">
      <span className="tg">{p.tag}</span>
      <h3>{p.title}</h3>
      <p>{p.summary}</p>
      {chips}<Links p={p} />
    </article>
  );
}

export function Projects({ projects }) {
  const feat = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);
  return (
    <section id="work">
      <h2>Projects</h2>
      <p className="sub">things I’ve built, with what I personally owned in each.</p>
      {feat.map((p) => <Card key={p.slug} p={p} feat />)}
      <div className="two">{rest.map((p) => <Card key={p.slug} p={p} />)}</div>
    </section>
  );
}

export function HowIBuild() {
  return (
    <section id="how">
      <h2>How I build</h2>
      <p className="sub">I care about how a product behaves at 10,000 users, not only on launch day.</p>
      <div className="hb">{principles.map(([t, d]) => <div className="t" key={t}><h3>{t}</h3><p>{d}</p></div>)}</div>
    </section>
  );
}

export function Stack({ groups }) {
  return (
    <section id="stack">
      <h2>Stack</h2>
      <p className="sub">What I reach for most.</p>
      <div>
        {groups.map((g) => (
          <div className="sr" key={g.name}>
            <h4>{g.name}</h4>
            <div className="chips">
              {g.items.map((i) => <span key={i} className={i === "and many more" ? "more" : "chip"}>{i}</span>)}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Hire() {
  return (
    <section id="hire">
      <h2>Work with me</h2>
      <p className="sub">Building a startup and need a tech partner? Bring the idea and I’ll turn it into a working product. Recruiters: I’m available for 6-month internships and full-time roles starting now.</p>
      <div className="wl">
        {services.map(([t, d]) => <a href="#contact" key={t}><b>{t}</b><span>{d}</span></a>)}
      </div>
    </section>
  );
}

function ContactForm() {
  const [state, setState] = useState("idle");
  const [f, setF] = useState({ name: "", email: "", message: "", website: "" });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setState("sending");
    try {
      await sendContact(f);
      setState("sent");
      setF({ name: "", email: "", message: "", website: "" });
    } catch (err) {
      setState("error");
    }
  }

  return (
    <form className="cf" onSubmit={submit}>
      <div className="row">
        <div className="f"><label htmlFor="n">Your name</label><input id="n" required maxLength={120} value={f.name} onChange={set("name")} autoComplete="name" /></div>
        <div className="f"><label htmlFor="e">Your email</label><input id="e" type="email" required value={f.email} onChange={set("email")} autoComplete="email" /></div>
      </div>
      <div className="f"><label htmlFor="m">Message</label><textarea id="m" required minLength={10} maxLength={4000} value={f.message} onChange={set("message")} /></div>
      <div className="hp" aria-hidden="true"><label>Leave this empty<input tabIndex={-1} autoComplete="off" value={f.website} onChange={set("website")} /></label></div>
      <div><button className="b p" type="submit" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Send message"}</button></div>
      {state === "sending" && <p className="st-msg">Sending. The server can take up to a minute to wake up.</p>}
      {state === "sent" && <p className="st-msg ok" role="status">Thanks, your message is in. I’ll reply by email.</p>}
      {state === "error" && (
        <p className="st-msg err" role="alert">
          That didn’t go through. Please email me directly at <a href={`mailto:${profile.email}`}>{profile.email}</a>.
        </p>
      )}
    </form>
  );
}

export function Contact() {
  return (
    <section id="contact">
      <h2>Let’s talk</h2>
      <p className="sub">Email is the fastest way to reach me.</p>
      <a className="em" href={`mailto:${profile.email}?subject=Opportunity%20for%20Rohit`}>{profile.email}</a>
      <p className="sub" style={{ marginBottom: 18 }}>Institute email: <a href={`mailto:${profile.instituteEmail}`} style={{ color: "var(--ac)" }}>{profile.instituteEmail}</a></p>
      <div className="btns">
        {profile.links.map(([l,i, u]) => 
            <>
              <a className="b" key={l} href={u} target="_blank" rel="noopener">
                  {(!null)?<img src={i} alt=""  class="h-5 inline mr-2"/> :""} 
                  {/* ternary op */}
                  {l}  
              </a>
            </>
           
          )}
      </div>
      
      {(FORM_URL || API) && <ContactForm />}
      {/* agr connected ni backend message service/forms service, then don't show message box - in case mere backend deploy plan ended */}
    </section>
  );
}
