import { useContext } from "react";
import { ContentCtx } from "../ctx";
import { profile } from "../data/profile";
import Hero from "../components/Hero";
import { Contact, HowIBuild, Highlights, Hire, Projects, Stack } from "../components/Sections";

export default function Home() {
  const c = useContext(ContentCtx);
  return (
    <main id="top" className="w">
      <Hero />
      <Highlights items={c.achievements} />
      <Projects projects={c.projects} />
      <p className="sub" style={{ margin: "18px 0 0" }}>
        More experiments and smaller builds live on <a href={profile.github} target="_blank" rel="noopener" style={{ color: "var(--ac)" }}>my GitHub</a>.
      </p>
      <HowIBuild />
      <Stack groups={c.skills} />
      <Hire />
      <Contact />
    </main>
  );
}
