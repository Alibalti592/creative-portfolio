import { useCallback, useEffect, useRef, useState } from "react";
import Hero from "./Hero";
import { About, Beyond, CampaignRoom, Capabilities, Contact, Lab, Process } from "./Sections";
import ProjectPage from "./ProjectPage";
import JethurPage from "./JethurPage";
import { projects } from "./data";
import { scrollToId, useEffects } from "./effects";

// The Jethur pitch in the menu. Set to false to hide the link; #jethur still opens the page.
const SHOW_JETHUR = true;

const links = [["work", "Work"], ["cases", "Case studies"], ["skills", "Skills"], ["the-other-side", "The other side"], ["about", "About"], ["contact", "Contact"]] as const;

function slugFromHash() {
  if (location.hash === "#jethur") return "jethur";
  const m = location.hash.match(/^#project-(.+)$/);
  return m && projects.some((p) => p.slug === m[1]) ? m[1] : null;
}

export default function App() {
  const [strategy, setStrategy] = useState(false);
  const [slug, setSlug] = useState<string | null>(null);
  const [menu, setMenu] = useState(false);
  const [here, setHere] = useState("");
  const [hideBar, setHideBar] = useState(false);
  const opener = useRef<HTMLElement | null>(null);
  useEffects();

  useEffect(() => {
    const sync = () => setSlug(slugFromHash());
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  useEffect(() => { document.documentElement.dataset.view = strategy ? "strategy" : "work"; }, [strategy]);

  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setHere(e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    ["top", ...links.map((l) => l[0]), "process"].forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  // The switch only appears where there is something underneath to see.
  useEffect(() => setHideBar(!["top", "work", ""].includes(here)), [here]);

  const click = (e: React.MouseEvent) => {
    const a = (e.target as Element).closest("a");
    const href = a?.getAttribute("href");
    if (!a || !href?.startsWith("#") || e.metaKey || e.ctrlKey) return;
    if (href === "#jethur" || href.startsWith("#project-")) { setMenu(false); if (!slug) opener.current = a; return; }
    e.preventDefault();
    setMenu(false);
    history.replaceState(null, "", href);
    requestAnimationFrame(() => scrollToId(href.slice(1)));
  };

  const close = useCallback(() => {
    const y = window.scrollY;
    history.replaceState(null, "", location.hash === "#jethur" ? "#top" : "#work");
    setSlug(null);
    requestAnimationFrame(() => { window.scrollTo(0, y); opener.current?.focus({ preventScroll: true }); });
  }, []);

  return (
    <div onClick={click}>
      <a className="skip" href="#work">Skip to the work</a>
      <div className="loader" aria-hidden="true"><p><span>Decoration</span><b>Strategy</b></p></div>
      <nav className={`nav on-${here || "top"} ${menu ? "open" : ""}`} aria-label="Main">
        <a href="#top" className="brand">Ali Balti</a>
        <button type="button" className="menu-btn" aria-expanded={menu} aria-controls="menu" onClick={() => setMenu(!menu)}>{menu ? "Close" : "Menu"}</button>
        <ul id="menu">{links.map(([id, label]) => <li key={id}><a href={`#${id}`} aria-current={here === id ? "true" : undefined}>{label}</a></li>)}{SHOW_JETHUR && <li><a href="#jethur" className="nav-jt">Jethur</a></li>}</ul>
      </nav>
      <main>
        <Hero />
        <Lab />
        <CampaignRoom />
        <About />
        <Capabilities />
        <Process />
        <Beyond />
        <Contact />
      </main>
      <div className={hideBar ? "switch off" : "switch"} role="group" aria-label="Choose what the page shows" {...(hideBar ? { inert: "" } : {})}>
        <button type="button" aria-pressed={!strategy} onClick={() => setStrategy(false)}>The work</button>
        <button type="button" aria-pressed={strategy} onClick={() => setStrategy(true)}>The strategy</button>
      </div>
      {slug === "jethur" && <JethurPage onClose={close} />}
      {slug && slug !== "jethur" && <ProjectPage slug={slug} onClose={close} />}
      <div className="cursor-ring" aria-hidden="true"><span /></div>
      <div className="cursor" aria-hidden="true" />
    </div>
  );
}
